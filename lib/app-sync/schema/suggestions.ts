import { UnionType } from "awscdk-appsync-decorators";

import { DiningSuggestion } from "./dining-suggestion";
import { GlasswareSuggestion } from "./glassware-suggestion";

@UnionType(GlasswareSuggestion, DiningSuggestion)
export class Suggestions {}
