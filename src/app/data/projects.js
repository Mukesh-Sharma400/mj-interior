import { photos } from "./gallery";

// Projects listed on /projects. `amountLakhs` is in lakh rupees and is used
// both for display and for sorting (largest first).

const residentialProjects = [
  { client: "Sanjay Walkar", location: "Dahisar Mori", amountLakhs: 22 },
  {
    client: "Sanjay Prajapati",
    location: "1503, Kamdhenu Commer",
    amountLakhs: 14,
  },
  { client: "George Philips", location: "1005, Juhi Green", amountLakhs: 12 },
  { client: "Prabhu Sir", location: "101, Esar Building", amountLakhs: 16 },
  { client: "Subhayu Sir", location: "1203, Juhi Green", amountLakhs: 23 },
  { client: "Dimple Metha", location: "Balkeshwar", amountLakhs: 12 },
  {
    client: "Sadashiv Ombale",
    location: "1206, Juhi Serenity",
    amountLakhs: 12,
  },
  { client: "Kannan Das", location: "1603, Juhi Serenity", amountLakhs: 12 },
  { client: "Rajgopal Das", location: "1604, Juhi Serenity", amountLakhs: 14 },
  { client: "Shekar Ayyar", location: "403, Juhi Green", amountLakhs: 15 },
  { client: "Bharat Jadhav", location: "303, Juhi Green", amountLakhs: 12 },
  { client: "Nasser Arivoli", location: "903, Juhi Green", amountLakhs: 13 },
  { client: "Yogesh Panchal", location: "201, Bhagyauday", amountLakhs: 14 },
];

const commercialProjects = [
  {
    client: "Niharika Mirage",
    location: "1001-1008 Office",
    amountLakhs: 35,
  },
  { client: "Naaz Advertising", location: "Kalyan-Shil Road", amountLakhs: 15 },
  { client: "Surti Collection", location: "Kamothe", amountLakhs: 15 },
  {
    client: "Sai Shah Residency",
    location: "Sector 36, Kamothe",
    amountLakhs: 18,
  },
  { client: "Star Bazaar", location: "Bichumbe-Panvel", amountLakhs: 14 },
  { client: "Wipro", location: "Airoli", amountLakhs: 12 },
  { client: "Globe Builders", location: "Dombivali", amountLakhs: 15 },
];

// Tabs on /projects. `photos` are used on the cards in order, and start again
// from the first if there are more projects than photos. They show MJ Interior's
// work in general, not necessarily the project on the card.
export const projectCategories = [
  {
    id: "residential",
    label: "Residential Projects",
    projects: residentialProjects,
    photos: [
      photos.bedroom,
      photos.livingRoom,
      photos.masterBedroom,
      photos.modularKitchen,
      photos.tvUnit,
      photos.wardrobeWall,
      photos.whiteKitchen,
      photos.bedroomWardrobe,
      photos.diningRoom,
      photos.bathroomVanity,
      photos.bedroomStudy,
      photos.mainDoor,
      photos.displayNiche,
    ],
  },
  {
    id: "commercial",
    label: "Commercial Projects",
    projects: commercialProjects,
    photos: [
      photos.officeWorkstations,
      photos.conferenceRoom,
      photos.officeCabin,
      photos.officeCorridor,
      photos.officeCabinets,
      photos.falseCeiling,
      photos.entranceLobby,
    ],
  },
];
