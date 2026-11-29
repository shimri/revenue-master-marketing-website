import { Timestamp } from 'firebase-admin/firestore';

export async function consumeDemoQuota(db, ipKey, now = Date.now()) {
  const refs = [db.collection('marketingMailLimits').doc(ipKey), db.collection('marketingMailLimits').doc('global')];
  const durations = [15 * 60 * 1000, 60 * 60 * 1000];
  const caps = [5, 40];
  return db.runTransaction(async tx => {
    const docs = await tx.getAll(...refs);
    const values = docs.map((doc, i) => {
      const data = doc.data();
      return data?.expiresAt?.toMillis() > now ? data : { count: 0, expiresAt: Timestamp.fromMillis(now + durations[i]) };
    });
    if (values.some((value, i) => value.count >= caps[i])) return false;
    refs.forEach((ref, i) => tx.set(ref, { ...values[i], count: values[i].count + 1 }));
    return true;
  });
}
