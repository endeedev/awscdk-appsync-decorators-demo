import { Code } from "aws-cdk-lib/aws-appsync";
import { JsResolver } from "awscdk-appsync-decorators";

import { DATABASE_DATA_SOURCE } from "../constants";

export class GetBeerResolver extends JsResolver {
  dataSource = DATABASE_DATA_SOURCE;
  code = Code.fromInline("// Get single beer");
}
