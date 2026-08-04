"use client";

import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

// Register fonts for proper Arabic support
Font.register({
  family: 'NotoSansArabic',
  src: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-fonts/hinted/ttf/NotoSansArabic/NotoSansArabic-Regular.ttf'
});

// Create styles
const styles = StyleSheet.create({
  page: {
    padding: 50,
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1E40AF',
  },
  headerArabic: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    fontFamily: 'NotoSansArabic',
    color: '#1E40AF',
  },
  subHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  subHeaderArabic: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    fontFamily: 'NotoSansArabic',
  },
  clientInfo: {
    fontSize: 10,
    marginBottom: 2,
    textAlign: 'center',
  },
  date: {
    fontSize: 10,
    textAlign: 'right',
    marginBottom: 16,
    color: '#666666',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 6,
    backgroundColor: '#E0F2FE',
    padding: 4,
  },
  sectionTitleArabic: {
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 4,
    marginBottom: 6,
    fontFamily: 'NotoSansArabic',
    color: '#1E40AF',
  },
  item: {
    fontSize: 9,
    marginBottom: 2,
    paddingLeft: 12,
  },
  itemArabic: {
    fontSize: 8,
    marginBottom: 2,
    paddingLeft: 12,
    fontFamily: 'NotoSansArabic',
    color: '#555555',
  },
  table: {
    marginTop: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#CCCCCC',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#CCCCCC',
    padding: 6,
  },
  tableRowHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#999999',
    padding: 6,
    backgroundColor: '#F0F9FF',
  },
  tableCol1: {
    width: '15%',
    fontSize: 8,
    fontWeight: 'bold',
  },
  tableCol2: {
    width: '55%',
    fontSize: 8,
  },
  tableCol3: {
    width: '15%',
    fontSize: 8,
    textAlign: 'right',
  },
  tableCol4: {
    width: '15%',
    fontSize: 8,
    textAlign: 'right',
  },
  tableColArabic: {
    width: '55%',
    fontSize: 7,
    fontFamily: 'NotoSansArabic',
    color: '#555555',
  },
  total: {
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 8,
    paddingRight: 8,
  },
  totalArabic: {
    fontSize: 9,
    fontFamily: 'NotoSansArabic',
    textAlign: 'right',
    marginTop: 2,
    paddingRight: 8,
  },
  footerText: {
    fontSize: 7,
    marginTop: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#CCCCCC',
    color: '#666666',
    textAlign: 'justify',
  },
  footerTextArabic: {
    fontSize: 6,
    marginTop: 2,
    fontFamily: 'NotoSansArabic',
    color: '#555555',
    textAlign: 'justify',
  },
  signature: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#CCCCCC',
  },
  signatureText: {
    fontSize: 9,
    marginTop: 4,
  },
  signatureLine: {
    fontSize: 9,
    marginTop: 20,
    marginBottom: 4,
  },
  smallPrint: {
    fontSize: 6,
    color: '#888888',
    marginTop: 4,
    textAlign: 'center',
  },
  smallPrintArabic: {
    fontSize: 5,
    fontFamily: 'NotoSansArabic',
    color: '#888888',
    marginTop: 2,
    textAlign: 'center',
  },
});

interface InvoicePDFProps {
  project: {
    name: string;
    nameAr?: string;
    clientName: string;
    location?: string;
    startDate: string;
    deliveryDate?: string;
    status: string;
    description?: string;
  };
  items: Array<{
    id: string;
    title: string;
    titleAr: string;
    subtasks: Array<{ description: string; descriptionAr: string }>;
    price: number;
  }>;
  invoiceNumber: string;
  date: string;
}

export function InvoicePDF({ project, items, invoiceNumber, date }: InvoicePDFProps) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <Text style={styles.header}>SITUATION N°{invoiceNumber}</Text>
        <Text style={styles.headerArabic}>حالة الأعمال رقم {invoiceNumber}</Text>

        <Text style={styles.subHeader}>DES TRAVAUX MENUISERIE BOIS</Text>
        <Text style={styles.subHeaderArabic}>أعمال النجارة الخشبية</Text>

        <Text style={styles.clientInfo}>{project.name}</Text>
        {project.nameAr && (
          <Text style={[styles.clientInfo, { fontFamily: 'NotoSansArabic', fontSize: 10 }]}>
            {project.nameAr}
          </Text>
        )}
        <Text style={styles.clientInfo}>Client / العميل: {project.clientName}</Text>

        <Text style={styles.date}>Date / التاريخ: {date}</Text>

        {/* Items */}
        {items.map((item, index) => (
          <View key={item.id}>
            <Text style={styles.sectionTitle}>
              {index + 1}/ {item.title}
            </Text>
            <Text style={styles.sectionTitleArabic}>{item.titleAr}</Text>

            {item.subtasks.map((subtask, subIndex) => (
              <View key={subIndex}>
                <Text style={styles.item}>- {subtask.description}</Text>
                <Text style={styles.itemArabic}>- {subtask.descriptionAr}</Text>
              </View>
            ))}
          </View>
        ))}

        {/* Table */}
        <View style={styles.table}>
          <View style={styles.tableRowHeader}>
            <Text style={styles.tableCol1}>N°</Text>
            <Text style={styles.tableCol2}>Article / البند</Text>
            <Text style={styles.tableCol3}>Prix (MAD)</Text>
          </View>

          {items.map((item, index) => (
            <View key={item.id} style={styles.tableRow}>
              <Text style={styles.tableCol1}>{index + 1}</Text>
              <View style={{ width: '55%' }}>
                <Text style={styles.tableCol2}>{item.title}</Text>
                <Text style={styles.tableColArabic}>{item.titleAr}</Text>
              </View>
              <Text style={styles.tableCol3}>{item.price.toFixed(2)}</Text>
            </View>
          ))}

          <View style={[styles.tableRow, { backgroundColor: '#F0F9FF' }]}>
            <Text style={[styles.tableCol1, { fontWeight: 'bold' }]}> </Text>
            <Text style={[styles.tableCol2, { fontWeight: 'bold' }]}>TOTAL / المجموع</Text>
            <Text style={[styles.tableCol3, { fontWeight: 'bold' }]}>{total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Fine Print - Legal & Payment Terms */}
        <View>
          <Text style={styles.footerText}>
            * Conformément à l'article L441-6 du Code de Commerce, le montant des intérêts de retard est de 1.5% par mois. 
            Tout retard de paiement au-delà de 30 jours entraînera l'application des intérêts de retard.
          </Text>
          <Text style={styles.footerTextArabic}>
            * وفقًا للمادة L441-6 من القانون التجاري، يبلغ معدل فوائد التأخير 1.5٪ شهريًا. أي تأخير في الدفع يتجاوز 30 يومًا سيؤدي إلى تطبيق فوائد التأخير.
          </Text>

          <Text style={styles.footerText}>
            * Loudiyi Menuiserie conserve la propriété des biens jusqu'au paiement intégral du prix convenu.
          </Text>
          <Text style={styles.footerTextArabic}>
            * تحتفظ شركة لوديي للنجارة بملكية البضائع حتى يتم سداد كامل الثمن المتفق عليه.
          </Text>

          <Text style={styles.footerText}>
            * Les informations contenues dans ce document sont confidentielles et ne peuvent être divulguées à des tiers sans autorisation écrite.
          </Text>
          <Text style={styles.footerTextArabic}>
            * المعلومات الواردة في هذا المستند سرية ولا يمكن الكشف عنها لأطراف ثالثة دون إذن كتابي.
          </Text>
        </View>

        {/* Signatures */}
        <View style={styles.signature}>
          <Text style={styles.signatureText}>
            Pour Loudiyi Menuiserie / شركة لوديي للنجارة
          </Text>
          <Text style={styles.signatureLine}>_________________________</Text>
          <Text style={styles.signatureText}>Nom: Taoufik Loudiyi</Text>
          <Text style={styles.signatureText}>Date: ___________</Text>

          <Text style={[styles.signatureText, { marginTop: 16 }]}>
            Pour le Client / العميل
          </Text>
          <Text style={styles.signatureLine}>_________________________</Text>
          <Text style={styles.signatureText}>Nom: {project.clientName}</Text>
          <Text style={styles.signatureText}>Date: ___________</Text>
        </View>

        {/* Footer */}
        <Text style={styles.smallPrint}>
          Loudiyi Menuiserie • Casablanca • Tél: [numéro] • Email: [email]
        </Text>
        <Text style={styles.smallPrintArabic}>
          شركة لوديي للنجارة • الدار البيضاء • هاتف: [رقم] • بريد إلكتروني: [بريد]
        </Text>
      </Page>
    </Document>
  );
}