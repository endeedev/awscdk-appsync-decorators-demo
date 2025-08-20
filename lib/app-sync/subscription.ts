import { Subscribe } from "awscdk-appsync-decorators";

import { Beer } from "./schema/beer";

export class Subscription {
  @Subscribe("addBeer")
  beerAdded = Beer;
}
