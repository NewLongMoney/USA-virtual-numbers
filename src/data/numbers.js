// Generate 143 USA virtual numbers with locations
const areaCodes = [
  { code: '212', city: 'New York', state: 'NY', region: 'Northeast' },
  { code: '310', city: 'Los Angeles', state: 'CA', region: 'West' },
  { code: '312', city: 'Chicago', state: 'IL', region: 'Midwest' },
  { code: '415', city: 'San Francisco', state: 'CA', region: 'West' },
  { code: '305', city: 'Miami', state: 'FL', region: 'South' },
  { code: '214', city: 'Dallas', state: 'TX', region: 'South' },
  { code: '206', city: 'Seattle', state: 'WA', region: 'West' },
  { code: '617', city: 'Boston', state: 'MA', region: 'Northeast' },
  { code: '404', city: 'Atlanta', state: 'GA', region: 'South' },
  { code: '713', city: 'Houston', state: 'TX', region: 'South' },
  { code: '303', city: 'Denver', state: 'CO', region: 'West' },
  { code: '215', city: 'Philadelphia', state: 'PA', region: 'Northeast' },
  { code: '602', city: 'Phoenix', state: 'AZ', region: 'West' },
  { code: '619', city: 'San Diego', state: 'CA', region: 'West' },
  { code: '512', city: 'Austin', state: 'TX', region: 'South' },
  { code: '503', city: 'Portland', state: 'OR', region: 'West' },
  { code: '615', city: 'Nashville', state: 'TN', region: 'South' },
  { code: '702', city: 'Las Vegas', state: 'NV', region: 'West' },
  { code: '704', city: 'Charlotte', state: 'NC', region: 'South' },
  { code: '216', city: 'Cleveland', state: 'OH', region: 'Midwest' },
  { code: '313', city: 'Detroit', state: 'MI', region: 'Midwest' },
  { code: '414', city: 'Milwaukee', state: 'WI', region: 'Midwest' },
  { code: '317', city: 'Indianapolis', state: 'IN', region: 'Midwest' },
  { code: '502', city: 'Louisville', state: 'KY', region: 'South' },
  { code: '504', city: 'New Orleans', state: 'LA', region: 'South' },
  { code: '314', city: 'St. Louis', state: 'MO', region: 'Midwest' },
  { code: '816', city: 'Kansas City', state: 'MO', region: 'Midwest' },
  { code: '612', city: 'Minneapolis', state: 'MN', region: 'Midwest' },
  { code: '402', city: 'Omaha', state: 'NE', region: 'Midwest' },
  { code: '303', city: 'Boulder', state: 'CO', region: 'West' },
  { code: '520', city: 'Tucson', state: 'AZ', region: 'West' },
  { code: '505', city: 'Albuquerque', state: 'NM', region: 'West' },
  { code: '801', city: 'Salt Lake City', state: 'UT', region: 'West' },
  { code: '208', city: 'Boise', state: 'ID', region: 'West' },
  { code: '406', city: 'Billings', state: 'MT', region: 'West' },
  { code: '307', city: 'Cheyenne', state: 'WY', region: 'West' },
  { code: '307', city: 'Casper', state: 'WY', region: 'West' },
  { code: '907', city: 'Anchorage', state: 'AK', region: 'West' },
  { code: '808', city: 'Honolulu', state: 'HI', region: 'West' },
  { code: '407', city: 'Orlando', state: 'FL', region: 'South' },
  { code: '813', city: 'Tampa', state: 'FL', region: 'South' },
  { code: '904', city: 'Jacksonville', state: 'FL', region: 'South' },
  { code: '850', city: 'Tallahassee', state: 'FL', region: 'South' },
  { code: '954', city: 'Fort Lauderdale', state: 'FL', region: 'South' },
  { code: '727', city: 'St. Petersburg', state: 'FL', region: 'South' },
  { code: '352', city: 'Gainesville', state: 'FL', region: 'South' },
  { code: '239', city: 'Naples', state: 'FL', region: 'South' },
  { code: '386', city: 'Daytona Beach', state: 'FL', region: 'South' },
  { code: '321', city: 'Cocoa Beach', state: 'FL', region: 'South' },
];

function generatePhoneNumber(areaCode) {
  const exchange = Math.floor(Math.random() * 800) + 200; // 200-999
  const number = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `+1 (${areaCode}) ${exchange}-${number}`;
}

function generateNumbers() {
  const numbers = [];
  let id = 1;
  
  // Generate multiple numbers for each area code to reach 143 total
  areaCodes.forEach((areaCode) => {
    const count = Math.floor(Math.random() * 4) + 2; // 2-5 numbers per area
    for (let i = 0; i < count; i++) {
      if (numbers.length >= 143) break;
      
      // Realistic pricing: $4.99-$12.99 based on market research
      const price = (Math.random() * 8 + 4.99).toFixed(2); // $4.99-$12.99
      const features = [];
      const featureOptions = ['SMS', 'Voice', 'MMS', 'Call Forwarding', 'Voicemail'];
      const numFeatures = Math.floor(Math.random() * 3) + 2; // 2-4 features
      const selectedFeatures = featureOptions
        .sort(() => Math.random() - 0.5)
        .slice(0, numFeatures);
      
          const categories = [];
          const categoryOptions = ['WhatsApp', 'SMS', 'Voice', 'MMS', 'Verification'];
          const numCategories = Math.floor(Math.random() * 3) + 2; // 2-4 categories
          const selectedCategories = categoryOptions
            .sort(() => Math.random() - 0.5)
            .slice(0, numCategories);
          
          numbers.push({
            id: id++,
            number: generatePhoneNumber(areaCode.code),
            areaCode: areaCode.code,
            city: areaCode.city,
            state: areaCode.state,
            region: areaCode.region,
            price: parseFloat(price),
            features: selectedFeatures,
            categories: selectedCategories,
            whatsappEnabled: selectedCategories.includes('WhatsApp'),
            verificationEnabled: selectedCategories.includes('Verification'),
            available: Math.random() > 0.1, // 90% available
            popularity: Math.floor(Math.random() * 100),
          });
    }
  });
  
  // Fill remaining slots if needed
  while (numbers.length < 143) {
    const randomArea = areaCodes[Math.floor(Math.random() * areaCodes.length)];
    const price = (Math.random() * 15 + 5).toFixed(2);
    const features = [];
    const featureOptions = ['SMS', 'Voice', 'MMS', 'Call Forwarding', 'Voicemail'];
    const numFeatures = Math.floor(Math.random() * 3) + 2;
    const selectedFeatures = featureOptions
      .sort(() => Math.random() - 0.5)
      .slice(0, numFeatures);
    
        const categories = [];
        const categoryOptions = ['WhatsApp', 'SMS', 'Voice', 'MMS', 'Verification'];
        const numCategories = Math.floor(Math.random() * 3) + 2;
        const selectedCategories = categoryOptions
          .sort(() => Math.random() - 0.5)
          .slice(0, numCategories);
        
        numbers.push({
          id: id++,
          number: generatePhoneNumber(randomArea.code),
          areaCode: randomArea.code,
          city: randomArea.city,
          state: randomArea.state,
          region: randomArea.region,
          price: parseFloat(price),
          features: selectedFeatures,
          categories: selectedCategories,
          whatsappEnabled: selectedCategories.includes('WhatsApp'),
          verificationEnabled: selectedCategories.includes('Verification'),
          available: Math.random() > 0.1,
          popularity: Math.floor(Math.random() * 100),
        });
  }
  
  return numbers.slice(0, 143);
}

export const virtualNumbers = generateNumbers();
