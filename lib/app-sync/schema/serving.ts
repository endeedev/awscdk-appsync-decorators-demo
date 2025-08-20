import { ObjectType, Scalar } from "awscdk-appsync-decorators";

@ObjectType()
export class Serving {
  f = Scalar.FLOAT;
  c = Scalar.FLOAT;
}
