import { MappingTemplate } from "aws-cdk-lib/aws-appsync";
import { VtlResolver } from "awscdk-appsync-decorators";

export class GetBeersResolver extends VtlResolver {
  requestMappingTemplate = MappingTemplate.fromString('# Beers request');
  responseMappingTemplate = MappingTemplate.fromString('# Beers response');
}
