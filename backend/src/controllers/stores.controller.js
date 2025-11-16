const prisma = require('../prismaClient');

async function listStores(req, res) {
  const qName = (req.query.name || '').toString();
  const qAddress = (req.query.address || '').toString();
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const sort = (req.query.sort || 'name:asc').toString();
  const [field, dir] = sort.split(':');

  try {
    const where = {};
    if (qName) where.name = { contains: qName, mode: 'insensitive' };
    if (qAddress) where.address = { contains: qAddress, mode: 'insensitive' };

    const stores = await prisma.store.findMany({
      where,
      skip,
      take: limit,
      orderBy: field === 'address' ? { address: dir === 'desc' ? 'desc' : 'asc' } : { name: dir === 'desc' ? 'desc' : 'asc' },
      include: { ratings: { select: { value: true, userId: true } } }
    });

    const formatted = stores.map(s => {
      const avg = s.ratings.length > 0 ? (s.ratings.reduce((a,b)=>a+b.value,0) / s.ratings.length) : 0;
      return {
        id: s.id, name: s.name, email: s.email, address: s.address, ownerId: s.ownerId,
        averageRating: Number(avg.toFixed(2)),
        ratingsCount: s.ratings.length
      };
    });

    res.json({ success: true, data: formatted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function createStore(req, res) {
  const { name, email, address, ownerId } = req.body;
  if (!name) return res.status(400).json({ success: false, message: 'Name required' });
  try {
    const store = await prisma.store.create({ data: { name, email: email || null, address: address || null, ownerId: ownerId || null } });
    res.json({ success: true, data: store });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function getStore(req, res) {
  const { id } = req.params;
  try {
    const store = await prisma.store.findUnique({ where: { id }, include: { ratings: true } });
    if (!store) return res.status(404).json({ success: false, message: 'Store not found' });
    const avg = store.ratings.length ? store.ratings.reduce((a,b)=>a+b.value,0)/store.ratings.length : 0;
    res.json({ success: true, data: { ...store, averageRating: Number(avg.toFixed(2)), ratingsCount: store.ratings.length }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

module.exports = { listStores, createStore, getStore };
