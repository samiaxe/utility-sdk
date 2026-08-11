import Applications from "@utils/terminal/Application/index";

enum AVALIABLE_APPS {}

enum AVALIABLE_LIBRARY {
  UTILITY = "utility",
  COMPONENTS = "shared-components",
}

export { AVALIABLE_APPS, AVALIABLE_LIBRARY };

export default {
  ...AVALIABLE_APPS,
  ...AVALIABLE_LIBRARY,
};
