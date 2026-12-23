// Bande de marques 3D (section « Brands in the catalogue » de index.html)
{
  // Logo officiel : déposez le fichier dans assets/, puis écrivez { name: "WIKA", logo: "assets/wika.svg" }
  const BRANDS = [
    { name: "WIKA" },
    { name: "Danfoss" },
    { name: "CITEC" },
    { name: "MEI" },
    { name: "Taylan" },
    { name: "Heliflex" },
    { name: "ADFlex" },
  ];

  const strip = document.getElementById("brand-strip");
  const cards = BRANDS.map(
    (brand) =>
      `<li class="bs-card">${brand.logo ? `<img src="${brand.logo}" alt="${brand.name}">` : brand.name}</li>`,
  ).join("");

  // La liste est répétée 4 fois pour que la boucle soit sans trou.
  strip.firstElementChild.innerHTML = [0, 1, 2, 3]
    .map(
      (copy) =>
        `<ul class="bs-group${copy ? " bs-copy" : ""}"${copy ? ' aria-hidden="true"' : ""}>${cards}</ul>`,
    )
    .join("");
}
