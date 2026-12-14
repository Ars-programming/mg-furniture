/**
 * Central photography library. Every image is served from the Unsplash CDN
 * (free licence) and resized by the custom loader in src/lib/image-loader.ts.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const img = {
  // Editorial and room scenes
  hero: u("1618221195710-dd6b41faaea6"),
  heroAlt: u("1758448511322-8bfc73daf606"),
  campaign: u("1781794902242-f8578908d640"),
  stillLife: u("1667312939978-64cf31718a6e"),
  minimalRoom: u("1567016376408-0226e4d0c1ea"),
  stairs: u("1601993957728-1e56ab70c5a8"),
  lightLounge: u("1564078516393-cf04bd966897"),
  terraceLiving: u("1783581040348-2bfff0b1559d"),
  quietCorner: u("1622527561244-74e49a3878a1"),
  shadowCurtain: u("1612196808827-9ff25cb6137a"),
  shadows: u("1583329550487-0fa300a4cd1a"),
  pendantLounge: u("1705321963943-de94bb3f0dd3"),
  oliveLounge: u("1738168246881-40f35f8aba0a"),
  glassLiving: u("1682184805271-11671b7ecf4c"),
  curvedSofaScene: u("1768144092684-c1a5dd6c7aad"),
  stoneLounge: u("1784790601988-7915393bc5a1"),
  warmLiving: u("1583847268964-b28dc8f51f92"),
  softLiving: u("1758565811176-ccd94357a844"),
  darkLiving: u("1724582586529-62622e50c0b3"),
  diningScene: u("1773578978637-c9771e7a9913"),
  bedroomBlue: u("1618221118493-9cfa1a1c00da"),
  stairShelves: u("1611048267604-2e59a19a4f97"),

  // Architecture
  woodCurves: u("1758800601206-11fe50fb1da8"),
  woodSpiral: u("1758801304964-417e328be877"),
  galleryHall: u("1627141440602-e9c1e5fd2fbf"),
  concreteStair: u("1778386015788-bb7d7a8128f3"),
  atrium: u("1771450092348-3185c8fb889a"),
  redStair: u("1794202219114-c48532665c35"),

  // Craft
  craftCarving: u("1659930087003-2d64e33181f7"),
  craftChisel: u("1497219055242-93359eeed651"),
  craftTools: u("1497218770144-3fea6dbc33fe"),
  craftDetail: u("1660796334938-cf0b03be7e6d"),
  craftWorkshop: u("1631396326646-c06a935ff3a6"),
  craftBench: u("1660796334912-8ce8e9c2cff0"),
  craftShavings: u("1470342495351-a5f90c5011cd"),
  craftPlane: u("1631396326838-de37e5f8bcbc"),
} as const;

/** Product photography, grouped by piece. */
export const p = {
  // Sofas
  sofaForest: u("1555041469-a586c61ea9bc"),
  sofaStone: u("1698936061086-2bf99c7b9fc5"),
  sofaCognac: u("1549187774-b4e9b0445b41"),
  sofaTufted: u("1493663284031-b7e3aefcae8e"),
  sofaPaleGrey: u("1634497885778-152eb6fd543d"),
  sofaSlate: u("1697978900478-8efb4386e91f"),
  sofaOliveCurve: u("1606744888344-493238951221"),
  sofaTerracotta: u("1768946131549-f03cafef7bc1"),
  sofaDetail: u("1776186243368-50a3ed7cd200"),
  sofaTouch: u("1762803841292-4bd571730968"),
  sofaEspresso: u("1599696848652-f0ff23bc911f"),
  sofaLounge: u("1758565811178-6341e9999f48"),
  sofaWarmRoom: u("1618221195710-dd6b41faaea6"),

  // Armchairs
  chairChestnut: u("1768946131536-39b5f3ec329d"),
  chairRoundCream: u("1759722667456-71e7bfd118b2"),
  chairTubThrow: u("1757969704802-4d0050f038d7"),
  chairSaffron: u("1631700679578-621a258507bb"),
  chairOchre: u("1723804685588-b8e95b2044f3"),
  chairYellowRoom: u("1586023492125-27b2c045efd7"),
  chairClubCognac: u("1605702098590-d552a98dc93d"),
  chairClubAntique: u("1601366533287-5ee4c763ae4e"),
  chairIvoryTufted: u("1567538096630-e0c55bd6374c"),
  chairSand: u("1763279934323-edb3735f6a6e"),
  chairLinen: u("1634148737510-727f137375e0"),
  chairPair: u("1718049719688-764249c6800d"),
  chairGreyThrow: u("1759722667490-e5fd31b8dbd5"),
  chairOakAmber: u("1714872245785-674ae3038d21"),
  chairOakRoom: u("1624985113578-3b6af96e5eed"),
  chairSwivel: u("1580480055273-228ff5388ef8"),

  // Coffee and side tables
  tableStacked: u("1619911013257-8f1fbc919fc9"),
  tableRoundWood: u("1642657547271-722df15ce6d6"),
  tableOval: u("1758565811033-84d1365000c6"),
  tableMonolith: u("1724582586580-8b52c02e99dd"),
  tableBrass: u("1559662780-33af019fd570"),
  tableStone: u("1662059361897-2bb64bf18a5a"),
  tableRibbed: u("1729784540613-60b2b0a75f9e"),
  tableRustic: u("1777513538143-8525eb3943f6"),
  tableLiving: u("1560184897-67f4a3f9a7fa"),

  // Dining tables
  diningWalnut: u("1604578762246-41134e37f9cc"),
  diningOak: u("1636138388621-258a72ecb07e"),
  diningCandle: u("1606660023296-81d67734170a"),
  diningRound: u("1577140917170-285929fb55b7"),
  diningRoundFlowers: u("1778088442645-ea930ccb7914"),
  diningUpholstered: u("1758977404039-6e834be8eca8"),
  diningSideboard: u("1758977404038-8aa1845d6635"),
  diningBlack: u("1505409628601-edc9af17fda6"),
  diningSunlit: u("1788104317221-e85195344eb2"),
  diningSetting: u("1562050344-f7ad946cee35"),
  diningWhite: u("1602872030490-4a484a7b3ba6"),
  diningGreyChairs: u("1615066390971-03e4e1c36ddf"),
  diningBlackChairs: u("1657524398377-567034729507"),

  // Dining chairs
  dchairBentwood: u("1640938776314-4d303f8a1380"),
  dchairBlond: u("1699588772787-1eed3b726e0a"),
  dchairWingGrey: u("1598300042247-d088f8ab3a91"),
  dchairEmerald: u("1617806118233-18e1de247200"),
  dchairSpindle: u("1650476524564-f94dc9669067"),
  dchairLeather: u("1598300056393-4aac492f4344"),

  // Beds
  bedTufted: u("1505693416388-ac5ce068fe85"),
  bedGrey: u("1778731525620-ae459167c176"),
  bedHeadboard: u("1512918728675-ed5a9ecdebfd"),
  bedPlatform: u("1578683010236-d716f9a3f461"),
  bedGallery: u("1562438668-bcf0ca6578f0"),
  bedPanel: u("1566665797739-1674de7a421a"),
  bedBlack: u("1586105251261-72a756497a11"),
  bedLuxe: u("1616594039964-ae9021a400a0"),
  bedMinimal: u("1765862835260-47843a7bba45"),
  bedMinimalB: u("1765862835319-18fb6f8caff6"),
  bedCream: u("1784653549288-07343300a44f"),

  // Wardrobes
  wardChalk: u("1643949914877-b20f30792c1e"),
  wardOak: u("1722349674028-a148f4364e43"),
  wardMirror: u("1672137233327-37b0c1049e77"),
  wardSmoked: u("1708397016786-8916880649b8"),
  wardGraphite: u("1722942626414-5775702d7a08"),
  wardLit: u("1662454419622-a41092ecd245"),
  wardLinden: u("1778731660303-1fa5ede75477"),
  wardOpen: u("1714386450251-54d9276d10dd"),
  wardWhite: u("1530411554903-7e745b9f1f6d"),

  // Sideboards
  sbSlatted: u("1713810958247-01dbd76b4a61"),
  sbHeron: u("1769690399048-acdcfa33cdc8"),
  sbWalnut: u("1721385675060-9982ec72385e"),
  sbTeakLow: u("1718524767499-7fe3a6ab4f8c"),
  sbStyled: u("1718524767485-933ffe403faa"),
  sbStyledB: u("1718524767487-7f98d4e5eeeb"),
  sbOak: u("1767963758785-b9def36c13e3"),
  sbDarkWood: u("1774429078795-0c3fe5ddba8f"),
  sbBlack: u("1718049719548-723e863fbccf"),
  sbBlackPlants: u("1547406482-7db6aa0b5fde"),
  sbTeakDrawers: u("1612908317776-a3afde8232fa"),
  sbCarved: u("1574501668452-39ee2dd312ab"),

  // Shelving
  shelfGrid: u("1593430980369-68efc5a5eb34"),
  shelfWalnut: u("1580628881159-4eae247a6bf5"),
  shelfTall: u("1594620302200-9a762244a156"),
  shelfWall: u("1642548083429-2283c4af718c"),
  shelfWallB: u("1690271965447-f873ea9b3448"),
  shelfLedge: u("1617283410420-76fd3d910621"),
  shelfLedgeB: u("1604062527894-55b0712bbee3"),
  shelfStudy: u("1611817083831-9a97057b21e1"),
} as const;
