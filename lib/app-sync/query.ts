import {
  Args,
  Cache,
  Required,
  RequiredList,
  Resolver,
  Scalar,
} from "awscdk-appsync-decorators";

import { BEERS_FUNCTION, SEARCH_FUNCTION } from "./constants";
import { GetBeerResolver } from "./resolvers/get-beer-resolver";
import { GetBeersResolver } from "./resolvers/get-beers-resolver";
import { Beer } from "./schema/beer";
import { Filters } from "./schema/filters";

class BeerArgs {
  @Required()
  sku = Scalar.ID;
}

class BeersArgs {
  @Required()
  filters = Filters;
}

export class Query {
  @Args(BeerArgs)
  @Resolver(GetBeerResolver)
  beer = Beer;

  @Args(BeersArgs)
  @RequiredList()
  @Resolver(GetBeersResolver, SEARCH_FUNCTION, BEERS_FUNCTION)
  @Cache(30)
  beers = [Beer];
}
