import { InputType, Scalar } from "awscdk-appsync-decorators";

@InputType("FiltersInput")
export class Filters {
  name = Scalar.STRING;
  brewery = Scalar.STRING;
}
