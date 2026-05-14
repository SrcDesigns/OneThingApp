import FoodTrackerImg from '../assets/FoodTracker-S1.jpg';
import FoodTracker_icon from '../assets/FoodTracker_icon.png';
import FoodScannerImg from '../assets/FoodIng-S1.jpg';
import FoodScannerImg2 from '../assets/FoodIng-S2.jpg';
import FoodScannerImg3 from '../assets/FoodIng-S3.jpg';
import FoodScanner_icon from '../assets/FoodIng_icon.jpg';
import SamethaluImg from '../assets/Samethalu-S1.png';
import SamethaluImg2 from '../assets/Samethalu-S2.png';
import TeluguSamethalu_icon from '../assets/TeluguSamethalu_icon.png';

const appData = [
  {
    "id": "food-tracker",
    "name": "FoodTracker",
    "tagline": "Track what you eat daily.",
    "description": "FoodTracker helps users monitor and analyze the food they consume every day. It allows users to keep track of ingredients, understand food quality, and make healthier choices.",
    "longDescription": "FoodTracker is a simple and lightweight application designed to help users keep track of their daily food consumption. Users can scan or enter food items and view ingredient details to understand whether the food is safe, moderate, or potentially harmful. The goal of the app is to make people more aware of what they eat and help them make better dietary decisions.",
    "version": "1.0",
    "category": "Health",
    "platform": "Android",
    "size": "20 MB",
    "lastUpdated": "Feb 2026",
    "features": [
      "Track daily food consumption",
      "Ingredient safety indicators",
      "Simple food analysis",
      "Lightweight and fast",
      "User-friendly interface"
    ],
    "howItWorks": [
      "Add or scan food product",
      "Ingredients are detected",
      "Food ingredients are analyzed",
      "Results are shown with safety indicators"
    ],
    "screenshots": [
      FoodTrackerImg,
      FoodTrackerImg,
    ],
    "icon": FoodTracker_icon,
    "playStoreUrl": "#",
    "apkUrl": "#"
  },
  {
    "id": "food-ingredients-scanner",
    "name": "Food Ingredients Scanner",
    "tagline": "Scan food labels instantly.",
    "description": "Food Ingredients Scanner allows users to scan packaged food labels and instantly detect the ingredients present in the product.",
    "longDescription": "Food Ingredients Scanner uses OCR technology to scan text from food packaging labels. The app detects ingredients listed on the label and provides a detailed explanation about them. It helps users understand which ingredients are safe, moderate, or harmful based on food safety guidelines.",
    "version": "1.0",
    "category": "Health",
    "platform": "Android",
    "size": "18 MB",
    "lastUpdated": "Feb 2026",
    "features": [
      "Scan food labels",
      "OCR text detection",
      "Ingredient identification",
      "Safety level indicators",
      "Simple ingredient explanations"
    ],
    "howItWorks": [
      "Open the scanner",
      "Capture the food label image",
      "Ingredients are detected using OCR",
      "App displays ingredient analysis"
    ],
    "screenshots": [
      FoodScannerImg,
      FoodScannerImg2,
      FoodScannerImg3,
      
    ],
    "icon": FoodScanner_icon,
    "playStoreUrl": "#",
    "apkUrl": "#"
  },
  {
    "id": "telugu-samethalu",
    "name": "Telugu Samethalu",
    "tagline": "Wisdom of Telugu proverbs.",
    "description": "Telugu Samethalu is a collection of traditional Telugu proverbs that reflect the wisdom and cultural heritage of Telugu language.",
    "longDescription": "Telugu Samethalu is an educational app that presents hundreds of Telugu proverbs along with their meanings and explanations. These proverbs carry deep life lessons and cultural knowledge. The app helps users, students, and children learn and understand the wisdom behind traditional Telugu sayings in a simple and engaging way.",
    "version": "1.0",
    "category": "Education",
    "platform": "Android",
    "size": "12 MB",
    "lastUpdated": "Jan 2026",
    "features": [
      "Large collection of Telugu proverbs",
      "Meaning and explanation",
      "Simple and clean interface",
      "Educational content",
      "Offline access"
    ],
    "howItWorks": [
      "Open the app",
      "Browse Telugu proverbs",
      "Read the meaning and explanation",
      "Learn and share with others"
    ],
    "screenshots": [
      SamethaluImg,
      SamethaluImg2,
    ],
    "icon": TeluguSamethalu_icon,
    "playStoreUrl": "#",
    "apkUrl": "#"
  }
];

export default appData;