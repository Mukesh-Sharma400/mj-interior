import livingRoom from "#/gallery-living-room.webp";
import bedroomWardrobe from "#/gallery-bedroom-wardrobe.webp";
import tvUnit from "#/gallery-tv-unit.webp";
import bedroom from "#/gallery-bedroom.webp";
import bedroomStudy from "#/gallery-bedroom-study.webp";
import lobbyShoeCabinet from "#/gallery-lobby-shoe-cabinet.webp";
import displayNiche from "#/gallery-display-niche.webp";
import entranceLobby from "#/gallery-entrance-lobby.webp";
import officeCabinets from "#/gallery-office-cabinets.webp";
import mainDoor from "#/gallery-main-door.webp";
import officeCorridor from "#/gallery-office-corridor.webp";
import falseCeiling from "#/gallery-false-ceiling.webp";
import officeCabin from "#/gallery-office-cabin.webp";
import conferenceRoom from "#/gallery-conference-room.webp";
import officeWorkstations from "#/gallery-office-workstations.webp";
import ceilingDetail from "#/gallery-ceiling-detail.webp";
import hallway from "#/gallery-hallway.webp";
import bathroom from "#/gallery-bathroom.webp";
import galleyKitchen from "#/gallery-galley-kitchen.webp";
import masterBedroom from "#/gallery-master-bedroom.webp";
import modularKitchen from "#/gallery-modular-kitchen.webp";
import bathroomVanity from "#/gallery-bathroom-vanity.webp";
import wardrobeWall from "#/gallery-wardrobe-wall.webp";
import bedroomWardrobeWindow from "#/gallery-bedroom-wardrobe-window.webp";
import diningRoom from "#/gallery-dining-room.webp";
import bedroomWoodwork from "#/gallery-bedroom-woodwork.webp";
import whiteKitchen from "#/gallery-white-kitchen.webp";

// Every photo with its alt text. Use these by name wherever a photo is needed.
export const photos = {
  livingRoom: {
    image: livingRoom,
    alt: "Living and dining room with wooden panelling",
  },
  bedroomWardrobe: {
    image: bedroomWardrobe,
    alt: "Bedroom with a two-tone wardrobe",
  },
  tvUnit: { image: tvUnit, alt: "Living room TV unit with open shelves" },
  bedroom: { image: bedroom, alt: "Bedroom with a wallpaper accent wall" },
  bedroomStudy: {
    image: bedroomStudy,
    alt: "Bedroom with built-in wardrobe and shelves",
  },
  masterBedroom: {
    image: masterBedroom,
    alt: "Master bedroom with a cushioned headboard",
  },
  bathroom: {
    image: bathroom,
    alt: "Bathroom with marble walls and ceiling lights",
  },
  ceilingDetail: {
    image: ceilingDetail,
    alt: "Ceiling and wall panelling detail",
  },
  conferenceRoom: { image: conferenceRoom, alt: "Office conference room" },
  diningRoom: {
    image: diningRoom,
    alt: "Dining room with an oval dining table",
  },
  whiteKitchen: { image: whiteKitchen, alt: "White L-shaped modular kitchen" },
  modularKitchen: {
    image: modularKitchen,
    alt: "Modular kitchen with wooden cabinets",
  },
  mainDoor: {
    image: mainDoor,
    alt: "Wooden main door with a decorative grille",
  },
  bedroomWoodwork: {
    image: bedroomWoodwork,
    alt: "Bedroom wardrobe and woodwork in progress",
  },
  bathroomVanity: {
    image: bathroomVanity,
    alt: "Bathroom vanity with a mirror cabinet",
  },
  displayNiche: {
    image: displayNiche,
    alt: "Lit display niche with a flower vase",
  },
  officeCabin: {
    image: officeCabin,
    alt: "Office cabin with patterned wall panelling",
  },
  bedroomWardrobeWindow: {
    image: bedroomWardrobeWindow,
    alt: "Bedroom with wooden wardrobes by the window",
  },
  officeCabinets: { image: officeCabinets, alt: "Office storage cabinets" },
  wardrobeWall: {
    image: wardrobeWall,
    alt: "Full-height wooden wardrobe wall",
  },
  falseCeiling: {
    image: falseCeiling,
    alt: "False ceiling with coloured LED lighting",
  },
  hallway: { image: hallway, alt: "Hallway leading to a room with shelving" },
  lobbyShoeCabinet: {
    image: lobbyShoeCabinet,
    alt: "Entrance lobby with a shoe cabinet",
  },
  officeWorkstations: {
    image: officeWorkstations,
    alt: "Open-plan office workstations",
  },
  officeCorridor: {
    image: officeCorridor,
    alt: "Office corridor with wooden panelling",
  },
  entranceLobby: {
    image: entranceLobby,
    alt: "Entrance lobby with a lit wooden door",
  },
  galleyKitchen: {
    image: galleyKitchen,
    alt: "Galley kitchen with a lit false ceiling",
  },
};

// The five photos shown in the home page gallery grid, in grid order
export const featuredGallery = [
  photos.livingRoom,
  photos.bedroomWardrobe,
  photos.tvUnit,
  photos.bedroom,
  photos.bedroomStudy,
];

// All photos on /gallery, in display order
export const gallery = [
  photos.masterBedroom,
  photos.bathroom,
  photos.tvUnit,
  photos.ceilingDetail,
  photos.conferenceRoom,
  photos.diningRoom,
  photos.whiteKitchen,
  photos.modularKitchen,
  photos.mainDoor,
  photos.bedroomWoodwork,
  photos.bathroomVanity,
  photos.livingRoom,
  photos.displayNiche,
  photos.officeCabin,
  photos.bedroom,
  photos.bedroomWardrobe,
  photos.bedroomStudy,
  photos.bedroomWardrobeWindow,
  photos.officeCabinets,
  photos.wardrobeWall,
  photos.falseCeiling,
  photos.hallway,
  photos.lobbyShoeCabinet,
  photos.officeWorkstations,
  photos.officeCorridor,
  photos.entranceLobby,
  photos.galleyKitchen,
];
