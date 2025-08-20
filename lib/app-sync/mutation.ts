import { ApiKey, Args, Oidc, Required, Resolver, Scalar } from "awscdk-appsync-decorators";

import { Beer } from "./schema/beer";
import { AddBeerResolver } from "./resolvers/add-beer-resolver";

class BeerArgs {
  @Required()
  sku = Scalar.ID;

  @Required()
  type = Scalar.STRING;

  @Required()
  name = Scalar.STRING;

  description = Scalar.STRING;
}

export class Mutation {
  @ApiKey()
  @Oidc()
  @Args(BeerArgs)
  @Resolver(AddBeerResolver)
  addBeer = Beer;
}
