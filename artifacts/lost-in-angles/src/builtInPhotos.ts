// Hifzu Rehman's real photos — bundled as static assets
import img01 from "@assets/20260705_193609_1783533630093.jpg";
import img02 from "@assets/20260705_193312_1783533630117.jpg";
import img03 from "@assets/20260705_193015_1783533630156.jpg";
import img04 from "@assets/20260705_192801_1783533630199.jpg";
import img05 from "@assets/20260705_192715_1783533630257.jpg";
import img06 from "@assets/20260705_182706_1783533630278.jpg";
import img07 from "@assets/20260705_182905_1783533630304.jpg";
import img08 from "@assets/20260705_181838_1783533630325.jpg";
import img09 from "@assets/20260705_175241_1783533630345.jpg";
import img10 from "@assets/20260705_175125_1783533630364.jpg";
import img11 from "@assets/20260611_180752_1783533630393.jpg";
import img12 from "@assets/lv_0_20260510004104_1783533630420.jpg";
import img13 from "@assets/lv_0_20260511010856_1783533630436.jpg";
import img14 from "@assets/lv_0_20260511011451_1783533630452.jpg";
import img15 from "@assets/lv_0_20260511142044_1783533630468.jpg";
import img16 from "@assets/20260328_161733_1783533630482.jpg";
import img17 from "@assets/20260328_161011_1783533630497.jpg";
import img18 from "@assets/20260328_160950_1783533630511.jpg";
import img19 from "@assets/20260328_154335_1783533630526.jpg";
import img20 from "@assets/20260301_162213_1783533630546.jpg";

export interface BuiltInPhoto {
  id: string;
  title: string;
  category: string;
  src: string;
  builtIn: true;
}

export const builtInPhotos: BuiltInPhoto[] = [
  { id: "bi-01", title: "Street Lamp at Dusk",    category: "street",    src: img01, builtIn: true },
  { id: "bi-02", title: "Court at Twilight",       category: "cinematic", src: img02, builtIn: true },
  { id: "bi-03", title: "Crimson Horizon",          category: "cinematic", src: img03, builtIn: true },
  { id: "bi-04", title: "Dusk Silhouette",          category: "nature",    src: img04, builtIn: true },
  { id: "bi-05", title: "Twilight Trees",           category: "nature",    src: img05, builtIn: true },
  { id: "bi-06", title: "Riverside Walk",           category: "nature",    src: img06, builtIn: true },
  { id: "bi-07", title: "Setting Sun",              category: "nature",    src: img07, builtIn: true },
  { id: "bi-08", title: "Morning Mist",             category: "nature",    src: img08, builtIn: true },
  { id: "bi-09", title: "Garden Gazebo",            category: "nature",    src: img09, builtIn: true },
  { id: "bi-10", title: "Wildflower Field",         category: "nature",    src: img10, builtIn: true },
  { id: "bi-11", title: "Golden Grass",             category: "nature",    src: img11, builtIn: true },
  { id: "bi-12", title: "Lantern Night",            category: "cinematic", src: img12, builtIn: true },
  { id: "bi-13", title: "Petunia Garden",           category: "nature",    src: img13, builtIn: true },
  { id: "bi-14", title: "Park Avenue",              category: "street",    src: img14, builtIn: true },
  { id: "bi-15", title: "Metro Sunset",             category: "street",    src: img15, builtIn: true },
  { id: "bi-16", title: "Horizon View",             category: "nature",    src: img16, builtIn: true },
  { id: "bi-17", title: "Solitary Stand",           category: "cinematic", src: img17, builtIn: true },
  { id: "bi-18", title: "Garden Walk",              category: "nature",    src: img18, builtIn: true },
  { id: "bi-19", title: "Cloud Formation",          category: "nature",    src: img19, builtIn: true },
  { id: "bi-20", title: "Winter Light",             category: "nature",    src: img20, builtIn: true },
];
