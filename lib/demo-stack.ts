import * as cdk from "aws-cdk-lib";
import * as appsync from "aws-cdk-lib/aws-appsync";
import { SchemaBinder } from "awscdk-appsync-decorators";
import { Construct } from "constructs";

import {
  BEERS_FUNCTION,
  DATABASE_DATA_SOURCE,
  SEARCH_DATA_SOURCE,
  SEARCH_FUNCTION,
} from "./app-sync/constants";
import { Query } from "./app-sync/query";
import { Mutation } from "./app-sync/mutation";
import { Subscription } from "./app-sync/subscription";

export class DemoStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Create the stack and api construct
    const binder = new SchemaBinder();
    const api = new appsync.GraphqlApi(this, "Api", {
      name: "Demo",
      definition: appsync.Definition.fromSchema(binder.schema),
      authorizationConfig: {
        defaultAuthorization: {
          authorizationType: appsync.AuthorizationType.API_KEY,
        },
        additionalAuthorizationModes: [
          {
            authorizationType: appsync.AuthorizationType.OIDC,
            openIdConnectConfig: {
              oidcProvider: "http://auth.demo.com",
            },
          },
        ],
      },
    });

    // Create the data source constucts
    const searchDataSource = api.addNoneDataSource(SEARCH_DATA_SOURCE);
    const databaseDataSource = api.addNoneDataSource(DATABASE_DATA_SOURCE);

    // Create any pipeline functions
    const searchFunction = new appsync.AppsyncFunction(this, SEARCH_FUNCTION, {
      api,
      name: SEARCH_FUNCTION,
      description: SEARCH_FUNCTION,
      dataSource: searchDataSource,
      code: appsync.Code.fromInline("// CODE"),
    });

    const beersFunction = new appsync.AppsyncFunction(this, BEERS_FUNCTION, {
      api,
      name: BEERS_FUNCTION,
      description: BEERS_FUNCTION,
      dataSource: databaseDataSource,
      requestMappingTemplate: appsync.MappingTemplate.fromString("# REQUEST"),
      responseMappingTemplate: appsync.MappingTemplate.fromString("# RESPONSE"),
    });

    // Bind the schema
    binder.addQuery(Query);
    binder.addMutation(Mutation);
    binder.addSubscription(Subscription);

    binder.bindSchema({
      dataSources: {
        [SEARCH_DATA_SOURCE]: searchDataSource,
        [DATABASE_DATA_SOURCE]: databaseDataSource,
      },
      functions: {
        [SEARCH_FUNCTION]: searchFunction,
        [BEERS_FUNCTION]: beersFunction,
      },
    });
  }
}
