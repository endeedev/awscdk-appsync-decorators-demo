import { EnumType, Scalar } from "awscdk-appsync-decorators";

@EnumType()
export class Color {
  LIGHT = Scalar.STRING;
  AMBER = Scalar.STRING;
  DARK = Scalar.STRING;
}
