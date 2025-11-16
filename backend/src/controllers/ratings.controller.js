const prisma = require('../prismaClient');

async function addOrUpdateRating(req, res) {
  const user = req.user;
  const storeId = req.params.id;
  const value = Number(req.body.value);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  if (![1,2,3,4,5].includes(value)) return res.status(400).json({ message: 'Rating must be 1..5' });

  try {
    const rating = await prisma.rating.upsert({
      where: { userId_storeId: { userId: user.id, storeId } },
      create: { userId: user.id, storeId, value },
      update: { value }
    });

    const agg = await prisma.rating.aggregate({
      where: { storeId },
      _avg: { value: true },
      _count: { value: true }
    });

    res.json({ success: true, data: { rating, averageRating: Number((agg._avg.value || 0).toFixed(2)), ratingsCount: agg._count.value }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function listRatingsForStore(req, res) {
  const storeId = req.params.id;
  try {
    const ratings = await prisma.rating.findMany({
      where: { storeId },
      include: { user: { select: { id: true, name: true, email: true } } }
    });
    res.json({ success: true, data: ratings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

module.exports = { addOrUpdateRating, listRatingsForStore };
