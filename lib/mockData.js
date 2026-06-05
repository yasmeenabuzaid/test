export const kpiData = {
  totalSales: { value: "$124,500", trend: "+12.5%", isPositive: true },
  orderCount: { value: "3,420", trend: "+5.2%", isPositive: true },
  atv: { value: "$36.40", trend: "-1.1%", isPositive: false },
};

export const topProducts = [
  { name: "wagyuBurger", sales: 450, revenue: 8500 },
  { name: "truffleFries", sales: 820, revenue: 6150 },
  { name: "spicyChicken", sales: 390, revenue: 4290 },
  { name: "classicMilkshake", sales: 610, revenue: 3050 },
  { name: "caesarSalad", sales: 210, revenue: 1890 },
];

export const channelMix = [
  { name: "dineIn", value: 45 },
  { name: "delivery", value: 35 },
  { name: "pickup", value: 20 },
];

export const salesTrend = [
  { time: "08:00", sales: 120 },
  { time: "10:00", sales: 450 },
  { time: "12:00", sales: 1200 },
  { time: "14:00", sales: 900 },
  { time: "16:00", sales: 600 },
  { time: "18:00", sales: 1500 },
  { time: "20:00", sales: 2100 },
  { time: "22:00", sales: 800 },
];

export const activeAlerts = [
  {
    id: 1,
    title: "unusualSalesDrop",
    description: "downtownSalesBelowAvg",
    severity: "P1",
    time: "minsAgo10",
  },
  {
    id: 2,
    title: "inventoryWarning",
    description: "truffleOilLow",
    severity: "P2",
    time: "hourAgo1",
  },
  {
    id: 3,
    title: "staffingRecommendation",
    description: "highFootfallPredicted",
    severity: "P3",
  },
];

export const hourlySalesData = [
  { time: "08:00", Mon: 120, Tue: 110, Wed: 130, Thu: 140, Fri: 180, Sat: 250, Sun: 220 },
  { time: "10:00", Mon: 180, Tue: 170, Wed: 190, Thu: 210, Fri: 260, Sat: 400, Sun: 380 },
  { time: "12:00", Mon: 450, Tue: 420, Wed: 480, Thu: 520, Fri: 600, Sat: 850, Sun: 800 },
  { time: "14:00", Mon: 320, Tue: 300, Wed: 340, Thu: 380, Fri: 450, Sat: 650, Sun: 600 },
  { time: "16:00", Mon: 210, Tue: 190, Wed: 230, Thu: 250, Fri: 320, Sat: 500, Sun: 450 },
  { time: "18:00", Mon: 550, Tue: 520, Wed: 580, Thu: 620, Fri: 850, Sat: 1100, Sun: 950 },
  { time: "20:00", Mon: 680, Tue: 650, Wed: 720, Thu: 780, Fri: 1100, Sat: 1400, Sun: 1200 },
  { time: "22:00", Mon: 250, Tue: 220, Wed: 260, Thu: 300, Fri: 550, Sat: 800, Sun: 650 },
];

export const dayPartPerformance = [
  { name: "breakfast", value: 15, sales: 18675 },
  { name: "lunch", value: 35, sales: 43575 },
  { name: "dinner", value: 40, sales: 49800 },
  { name: "lateNight", value: 10, sales: 12450 },
];

export const menuEngineeringData = [
  { name: "wagyuBurger", popularity: 85, profitability: 90, type: "star" },
  { name: "truffleFries", popularity: 75, profitability: 85, type: "star" },
  { name: "caesarSalad", popularity: 40, profitability: 70, type: "puzzle" },
  { name: "ribeyeSteak", popularity: 30, profitability: 95, type: "puzzle" },
  { name: "classicCola", popularity: 90, profitability: 40, type: "plowhorse" },
  { name: "basicFries", popularity: 80, profitability: 35, type: "plowhorse" },
  { name: "avocadoToast", popularity: 20, profitability: 30, type: "dog" },
  { name: "onionRings", popularity: 25, profitability: 25, type: "dog" },
];

export const productPerformanceList = [
  { id: "P001", name: "wagyuBurger", category: "mains", sales: 450, revenue: 8500, growth: "+12%", status: "trending" },
  { id: "P002", name: "truffleFries", category: "sides", sales: 820, revenue: 6150, growth: "+8%", status: "stable" },
  { id: "P003", name: "spicyChicken", category: "mains", sales: 390, revenue: 4290, growth: "-2%", status: "stable" },
  { id: "P004", name: "classicMilkshake", category: "desserts", sales: 610, revenue: 3050, growth: "+15%", status: "trending" },
  { id: "P005", name: "caesarSalad", category: "mains", sales: 210, revenue: 1890, growth: "-5%", status: "warning" },
];

export const basketAnalysis = [
  { id: "B1", primary: "wagyuBurger", paired: "truffleFries", frequency: "68%", confidence: "high" },
  { id: "B2", primary: "spicyChicken", paired: "classicMilkshake", frequency: "45%", confidence: "medium" },
  { id: "B3", primary: "ribeyeSteak", paired: "redWineGlass", frequency: "55%", confidence: "high" },
];

export const reportsList = [
  { id: "R001", title: "endOfDaySales", category: "sales", frequency: "daily", lastGenerated: "twoHoursAgo", status: "ready" },
  { id: "R002", title: "weeklyInventoryVariance", category: "operations", frequency: "weekly", lastGenerated: "oneDayAgo", status: "ready" },
  { id: "R003", title: "staffPerformanceMatrix", category: "hr", frequency: "monthly", lastGenerated: "fiveDaysAgo", status: "ready" },
  { id: "R004", title: "discountVoidAnalysis", category: "lossPrevention", frequency: "weekly", lastGenerated: "twoDaysAgo", status: "ready" },
  { id: "R005", title: "menuEngineeringQuadrants", category: "analytics", frequency: "monthly", lastGenerated: "oneWeekAgo", status: "ready" },
  { id: "R006", title: "channelProfitability", category: "sales", frequency: "weekly", lastGenerated: "threeDaysAgo", status: "ready" },
];

export const reportPreviewColumns = ["colTime", "colBranch", "colCategory", "colGrossSales", "colDiscounts", "colNetSales"];
export const reportPreviewData = [
  ["08:00 - 10:00", "downtown", "breakfast", "$1,250.00", "$50.00", "$1,200.00"],
  ["10:00 - 12:00", "downtown", "lunch", "$3,400.00", "$120.00", "$3,280.00"],
  ["12:00 - 14:00", "downtown", "lunch", "$5,600.00", "$300.00", "$5,300.00"],
  ["14:00 - 16:00", "downtown", "afternoon", "$2,100.00", "$80.00", "$2,020.00"],
  ["16:00 - 18:00", "downtown", "dinner", "$4,800.00", "$150.00", "$4,650.00"],
];

export const chatHistory = [
  {
    id: 1,
    role: "user",
    content: "chatQuery1",
    time: "10:24 AM"
  },
  {
    id: 2,
    role: "assistant",
    content: "chatResponse1",
    time: "10:24 AM",
    sql: "SELECT item_name, SUM(quantity) as total_sales\nFROM sales_data\nWHERE date BETWEEN '2023-03-22' AND '2023-04-20'\nGROUP BY item_name\nORDER BY total_sales DESC\nLIMIT 3;",
    chartData: [
      { name: "spicyChicken", sales: 1240 },
      { name: "wagyuBurger", sales: 980 },
      { name: "datesMilkshake", sales: 850 }
    ],
    suggestions: ["compareWithPrev", "showByBranch", "compareBranchesAr"]
  }
];

export const forecastingData = [
  { date: "Oct 1", actual: 4200 },
  { date: "Oct 2", actual: 4500 },
  { date: "Oct 3", actual: 4100 },
  { date: "Oct 4", actual: 4800 },
  { date: "Oct 5", actual: 5200 },
  { date: "Oct 6", actual: 6100 },
  { date: "Oct 7", actual: 5900, event: "nationalHoliday" },
  { date: "Oct 8", actual: 4300, forecast: 4300, lower: 4300, upper: 4300 },
  { date: "Oct 9", forecast: 4400, lower: 4100, upper: 4700 },
  { date: "Oct 10", forecast: 4150, lower: 3800, upper: 4500 },
  { date: "Oct 11", forecast: 4900, lower: 4400, upper: 5400, event: "weekendPromo" },
  { date: "Oct 12", forecast: 5300, lower: 4700, upper: 5900 },
  { date: "Oct 13", forecast: 6200, lower: 5500, upper: 6900 },
  { date: "Oct 14", forecast: 6000, lower: 5400, upper: 6600 },
];

export const anomaliesList = [
  { id: "A1", metric: "salesVolume", expected: "450-500", actual: "310", severity: "P1", branch: "downtown", time: "minsAgo10" },
  { id: "A2", metric: "voidRate", expected: "< 2%", actual: "5.4%", severity: "P2", branch: "mallBranch", time: "hourAgo1" },
  { id: "A3", metric: "prepTime", expected: "12 mins", actual: "18 mins", severity: "P3", branch: "uptown", time: "hoursAgo2" },
];

export const actionInsights = [
  { id: "I1", title: "inventoryShortageRisk", description: "truffleOilDesc", action: "orderNow" },
  { id: "I2", title: "staffOptimization", description: "kitchenBottlenecks", action: "adjustSchedule" },
];

export const healthStatus = [
  { branch: "downtown", integration: "Foodics POS", status: "healthy", lastSync: "minsAgo10", uptime: "99.9%" },
  { branch: "mallBranch", integration: "Foodics POS", status: "syncing", lastSync: "In Progress...", uptime: "99.9%" },
  { branch: "uptown", integration: "Foodics POS", status: "disconnected", lastSync: "hoursAgo2", uptime: "98.2%" },
];

export const healthLogs = [
  "[10:45:22] INFO: Successful sync for Downtown (244 records)",
  "[10:47:11] WARN: Latency spike detected on Foodics API gateway",
  "[10:52:05] ERROR: Connection timeout for Uptown branch (Attempt 1/3)",
  "[10:55:30] ERROR: Connection timeout for Uptown branch (Attempt 2/3)",
  "[11:00:15] INFO: Initiating manual resync for Mall Branch...",
  "[11:00:18] INFO: Syncing Mall Branch... (25%)",
];

export const usersList = [
  { id: "U1", name: "Ahmed Mansour", email: "ahmed@nabrix.com", role: "superAdmin", scope: "allBranches", status: "active" },
  { id: "U2", name: "Sarah Jenkins", email: "sarah@nabrix.com", role: "regionalManager", scope: "downtown, uptown", status: "active" },
  { id: "U3", name: "Faisal Ali", email: "faisal@nabrix.com", role: "branchManager", scope: "mallBranch", status: "active" },
  { id: "U4", name: "Elena Rostova", email: "elena@nabrix.com", role: "analyst", scope: "allBranches", status: "disabled" },
];
