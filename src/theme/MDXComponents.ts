import MDXComponents from "@theme-original/MDXComponents";
import SpotVideo from "@site/src/components/SpotVideo";

// 讓文章不必 import 就能寫 <SpotVideo spot="景點 id" />。
export default { ...MDXComponents, SpotVideo };
