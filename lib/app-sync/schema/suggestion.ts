import { InterfaceType, Scalar } from "awscdk-appsync-decorators";

@InterfaceType()
export class Suggestion {
  value = Scalar.STRING;
}
