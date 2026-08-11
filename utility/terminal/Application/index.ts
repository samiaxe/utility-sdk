import type { ApplicationType } from "@type/Application";
import APPLICATION_KEYS from "@utils/utility/terminal/Application";

class Applications {
  name: string;
  path: string | null;
  port: number;
  constructor(data: ApplicationType) {
    this.name = data.name;
    this.path = data.path;
    this.port = data.port;
  }
}
export default Applications;

export const applicationConfig = ({
  applicationKey,
}: {
  applicationKey: string;
}) => {
  console.log("dsfsdf", applicationKey, APPLICATION_KEYS);
  // switch(applicationKey){
  //     case APPLICATION_KEYS
  // }
};

export const getAppsName = (applicationConfigObject) =>
  Object.keys(applicationConfigObject);
