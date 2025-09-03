export default function StatCards({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
      <div className="bg-white p-2 rounded shadow text-center">
        <p>{stats.purchases.count} Purchases</p>
        <p>{stats.purchases.value.toFixed(2)} INR</p>
      </div>
      <div className="bg-white p-2 rounded shadow text-center">
        <p>{stats.redemptions.count} Redemptions</p>
        <p>{stats.redemptions.value.toFixed(2)} INR</p>
      </div>
      <div className="bg-white p-2 rounded shadow text-center">
        <p>{stats.transactions.count} Reg. Transactions</p>
        <p>{stats.transactions.value.toFixed(2)} INR</p>
      </div>
      <div className="bg-white p-2 rounded shadow text-center">
        <p>{stats.sipRejections.count} SIP Rejections</p>
        <p>{stats.sipRejections.value.toFixed(2)} INR</p>
      </div>
      <div className="bg-white p-2 rounded shadow text-center">
        <p>{stats.newSip.count} New SIP</p>
        <p>{stats.newSip.value.toFixed(2)} INR</p>
      </div>
    </div>
  );
}