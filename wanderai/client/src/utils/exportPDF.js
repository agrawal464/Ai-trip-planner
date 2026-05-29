import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const exportTripToPDF = (trip) => {
  const doc = new jsPDF();
  
  // Title
  doc.setFontSize(22);
  doc.setTextColor(79, 70, 229); // Indigo 600
  doc.text(`WanderAI Trip: ${trip.title}`, 14, 20);
  
  // Subtitle
  doc.setFontSize(14);
  doc.setTextColor(100);
  doc.text(`Destination: ${trip.destination}`, 14, 30);
  doc.text(`Dates: ${new Date(trip.startDate).toLocaleDateString()} to ${new Date(trip.endDate).toLocaleDateString()}`, 14, 38);

  // Budget
  doc.setFontSize(12);
  doc.setTextColor(0);
  doc.text('Estimated Budget Breakdown', 14, 50);
  
  const budgetData = [
    ['Hotel', `₹${trip.budget.breakdown.hotel}`],
    ['Food', `₹${trip.budget.breakdown.food}`],
    ['Transport', `₹${trip.budget.breakdown.transport}`],
    ['Activities', `₹${trip.budget.breakdown.activities}`],
    ['Total', `₹${trip.budget.total}`],
  ];

  autoTable(doc, {
    startY: 55,
    head: [['Category', 'Amount']],
    body: budgetData,
    theme: 'grid',
    headStyles: { fillColor: [13, 148, 136] }, // Teal 600
  });

  // Itinerary
  let currentY = doc.lastAutoTable.finalY + 15;
  
  trip.itinerary.forEach((day, index) => {
    if (currentY > 250) {
      doc.addPage();
      currentY = 20;
    }
    
    doc.setFontSize(14);
    doc.setTextColor(79, 70, 229);
    doc.text(`Day ${day.day}: ${day.theme}`, 14, currentY);
    currentY += 10;
    
    const activities = day.activities.map(a => [
      a.time, 
      a.name, 
      a.description,
      `₹${a.estimatedCost}`
    ]);

    autoTable(doc, {
      startY: currentY,
      head: [['Time', 'Activity', 'Notes', 'Est. Cost']],
      body: activities,
      theme: 'striped',
      styles: { cellWidth: 'wrap' },
      columnStyles: {
        0: { cellWidth: 30 },
        1: { cellWidth: 40 },
        2: { cellWidth: 'auto' },
        3: { cellWidth: 25 },
      }
    });
    
    currentY = doc.lastAutoTable.finalY + 15;
  });

  // Footer
  doc.setFontSize(10);
  doc.setTextColor(150);
  doc.text('Planned with WanderAI \u2764\uFE0F', 14, 290);
  
  doc.save(`WanderAI_${trip.destination.replace(/\s+/g, '_')}.pdf`);
};
