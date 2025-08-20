import { ObjectType, Scalar } from "awscdk-appsync-decorators";

@ObjectType()
export class Origin {
  country = Scalar.STRING;
  region = Scalar.STRING;
}
