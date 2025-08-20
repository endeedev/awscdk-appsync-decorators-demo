import { ObjectType, Scalar } from "awscdk-appsync-decorators";

@ObjectType()
export class Category {
  primary = Scalar.STRING;
  secondary = [Scalar.STRING];
}
