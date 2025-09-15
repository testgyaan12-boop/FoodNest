import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const handleDownloadPdf = async (orderId: string) => {
    const receiptElement = document.getElementById(`receipt-${orderId}`);
    if (!receiptElement) {
        console.error('Receipt element not found!');
        return;
    }
    
    const canvas = await html2canvas(receiptElement, {
        scale: 2, // Higher scale for better quality
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`receipt-${orderId}.pdf`);
};
