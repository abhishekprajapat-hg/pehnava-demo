export const stores = {
  pehnava: {
    name: 'Pehnava by Bhumi',
    currency: 'INR',
    instagram: 'https://www.instagram.com/phenava_.in/',
  },
}

const items = [
  ['quilted-collar-jacket', 'Quilted Collar Jacket', 'Winterwear', 1899, 'Burgundy', '#602b3a', ['jacket', 'jacket-back', 'jacket-detail'], 'A softly quilted jacket with a wide collar and a straight fit. Layer it over a fine knit.'],
  ['ribbed-knit-top', 'Ribbed Knit Top', 'Tops', 899, 'Wine', '#67303d', ['knit'], 'A close-fitting ribbed knit with a high neckline and long sleeves.'],
  ['fleece-zip-jacket', 'Fleece Zip Jacket', 'Winterwear', 1499, 'Oat', '#bba78f', ['fleece'], 'A soft fleece layer with a stand collar and full-length zip.'],
  ['printed-midi-dress', 'Printed Midi Dress', 'Dresses', 1599, 'Ivory', '#e7d7bc', ['dresses'], 'A floral midi with an easy waist and a softly gathered skirt.'],
  ['wool-blend-coat', 'Wool Blend Coat', 'Winterwear', 2699, 'Espresso', '#584236', ['coat'], 'A tailored layer with an easy shoulder and a button front.'],
  ['cable-knit-sweater', 'Cable Knit Sweater', 'Winterwear', 1599, 'Cream', '#e4d8c4', ['sweater'], 'A textured knit with a relaxed cut and a high collar.'],
  ['satin-drape-blouse', 'Satin Drape Blouse', 'Tops', 1199, 'Olive', '#777b51', ['satin-blouse'], 'A softly draped satin blouse with an easy collar and long sleeves.'],
  ['cotton-wrap-top', 'Cotton Wrap Top', 'Tops', 1099, 'Dusty Rose', '#b46d78', ['cotton-wrap-top'], 'A breathable cotton top with a flattering wrap front and waist tie.'],
  ['tailored-check-blazer', 'Tailored Check Blazer', 'Winterwear', 2299, 'Taupe Check', '#817469', ['check-blazer'], 'A polished checked blazer with notched lapels and a relaxed tailored fit.'],
  ['longline-cardigan', 'Longline Cardigan', 'Winterwear', 1699, 'Camel', '#b4875d', ['longline-cardigan'], 'A cozy open-front cardigan with ribbed texture and practical patch pockets.'],
  ['rust-shirt-dress', 'Rust Shirt Dress', 'Dresses', 1799, 'Terracotta', '#a8523c', ['rust-shirt-dress'], 'An effortless button-front midi dress with a matching waist belt.'],
  ['sage-wrap-dress', 'Sage Floral Wrap Dress', 'Dresses', 1899, 'Sage', '#87947b', ['sage-wrap-dress'], 'A floral wrap midi with a gentle V neckline and an adjustable tie.'],
]

export const catalog = items.map(([id, name, category, price, colour, swatch, photos, description], index) => ({
  storeId: 'pehnava', id, name, category, price, colour, swatch, description,
  images: photos.map(photo => '/images/' + photo + '.webp'),
  sizes: ['S', 'M', 'L', 'XL'],
  newArrival: index >= 6,
}))
