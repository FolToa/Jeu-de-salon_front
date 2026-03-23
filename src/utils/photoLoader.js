export function loadPhotos(category) {
  var images;
  switch (category) {
    case "rap_h":
      images = import.meta.glob(
        `/src/assets/caroussel/rap_h/*.{jpg,png,jpeg}`,
        { eager: true }
      );
      break;
    case "mobile_app":
      images = import.meta.glob(
        `/src/assets/caroussel/mobile_app/*.{jpg,png,jpeg}`,
        { eager: true }
      );
      break;
    default:
      images = {};
  }
  /*const images = import.meta.glob(
    `/src/assets/caroussel/${category}/*.{jpg,png,jpeg}`,
    { eager: true }
  );*/

  return Object.entries(images).map(([path, module], index) => ({
    id: index,
    link: module.default,
    theme: category
  }));
}
