import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 30, backgroundColor: '#f3f4f6' },
  title: { fontSize: 18, marginBottom: 10 },
  card: { backgroundColor: 'white', padding: 10, marginBottom: 10, borderRadius: 5 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
});

const DashboardPdf = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>Financial Dashboard Stats</Text>
      <View style={styles.card}>
        <Text>AUM: {data.aum.value} {data.aum.unit} (+{data.aum.change}% MoM)</Text>
      </View>
      <View style={styles.card}>
        <Text>SIP: {data.sip.value} {data.sip.unit} (+{data.sip.change}% MoM)</Text>
      </View>
      <View style={styles.card}>
        <Text>Clients: Online {data.clients.online}, New {data.clients.new}, Active {data.clients.active}, Inactive {data.clients.inactive}</Text>
      </View>
      <View style={styles.card}>
        <Text>Stats:</Text>
        <Text>Purchases: {data.stats.purchases.count} ({data.stats.purchases.value} INR)</Text>
        <Text>Redemptions: {data.stats.redemptions.count} ({data.stats.redemptions.value} INR)</Text>
        <Text>Reg. Transactions: {data.stats.transactions.count} ({data.stats.transactions.value} INR)</Text>
        <Text>SIP Rejections: {data.stats.sipRejections.count} ({data.stats.sipRejections.value} INR)</Text>
        <Text>New SIP: {data.stats.newSip.count} ({data.stats.newSip.value} INR)</Text>
      </View>
    </Page>
  </Document>
);

export default DashboardPdf;