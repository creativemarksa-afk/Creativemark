import sharp from "sharp";

sharp("public/images/CreativeMarkFavicon.png")
  .resize(48, 48)
  .toFile("public/images/favicon-48x48.png", (err) => {
    if (err) console.error(err);
    else console.log("Created favicon-48x48.png");
  });
