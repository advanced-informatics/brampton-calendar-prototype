// Sample data only: real Brampton street names with made-up house numbers, and invented collection days and rules.
// None of it comes from the City of Brampton. Descriptions, reasons and links are placeholders.
// Each address has a weekday (0 = Sunday) and which week of the two-week cycle recycling falls on.
// Garbage and recycling alternate weekly; organics are collected every week;
// yard waste goes with recycling, from April to November.
window.CALENDAR_DATA = {
  wasteTypes: {
    garbage: {
      label: 'Garbage', colour: '#8a6d3b',
      description: 'Sample text: how to put out garbage, and by what time.',
      link: '#garbage'
    },
    recycling: {
      label: 'Recycling', colour: '#1f6fb2',
      description: 'Sample text: what goes in recycling, and how to put it out.',
      link: '#recycling'
    },
    organics: {
      label: 'Organics', colour: '#2e8540',
      description: 'Sample text: what goes in organics, and how to put it out.',
      link: '#organics'
    },
    yard: {
      label: 'Yard waste', colour: '#7b3fa0',
      description: 'Sample text: what counts as yard waste, and how to put it out.',
      link: '#yard-waste'
    }
  },
  // Why an address has no collection. Placeholder wording.
  noServiceReasons: {
    business: {
      text: 'This is a business address. Businesses arrange their own waste collection with a private contractor.',
      link: '#business-waste'
    },
    condo: {
      text: 'This building is collected by a private contractor arranged by the building management, not by the City.',
      link: '#multi-residential'
    },
    development: {
      text: 'This is a new development that the City does not collect from yet.',
      link: '#new-developments'
    }
  },
  // Holidays for the mock: Ontario's public holidays and the Civic Holiday, to the end of the months shown,
  // with Boxing Day 2026 (a Saturday) on the Monday it is observed.
  // Illustrative only, not the City's list. Illustrative rule: a weekday holiday moves that day's collections and the rest
  // of the week's one day later, so a Friday collection moves to Saturday.
  holidays: [
    { date: '2026-12-25', name: 'Christmas Day' },
    { date: '2026-12-28', name: 'Boxing Day' },
    { date: '2027-01-01', name: "New Year's Day" },
    { date: '2027-02-15', name: 'Family Day' },
    { date: '2027-03-26', name: 'Good Friday' },
    { date: '2027-05-24', name: 'Victoria Day' },
    { date: '2027-07-01', name: 'Canada Day' },
    { date: '2027-08-02', name: 'Civic Holiday' },
    { date: '2027-09-06', name: 'Labour Day' },
    { date: '2027-10-11', name: 'Thanksgiving' }
  ],
  yardSeason: { from: 3, to: 10 }, // months, 0 = January
  monthsAhead: 12,
  addresses: [
    { id: 'a0', label: '300 Main Street North, Brampton', weekday: 5, recyclingWeek: 1 },
    { id: 'a1', label: '245 Queen Street West, Brampton', weekday: 5, recyclingWeek: 0 },
    { id: 'a2', label: '85 Bovaird Drive East, Brampton', weekday: 3, recyclingWeek: 1 },
    { id: 'a3', label: '95 Bovaird Drive East, Brampton', weekday: 3, recyclingWeek: 1 },
    { id: 'a4', label: '3420 Chinguacousy Road, Brampton', weekday: 1, recyclingWeek: 0 },
    { id: 'a5', label: '690 Williams Parkway, Brampton', weekday: null, recyclingWeek: 0, noService: 'development' },
    { id: 'a6', label: '3115 Steeles Avenue East, Brampton', weekday: null, recyclingWeek: 0, noService: 'business' },
    { id: 'a7', label: '4090 Sandalwood Parkway East, Brampton', weekday: null, recyclingWeek: 0, noService: 'condo' }
  ]
};
