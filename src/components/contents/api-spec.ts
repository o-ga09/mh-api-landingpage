// MH-API (o-ga09/MH-API の doc/openapi/swagger.yaml, internal/presenter/server.go) に準拠したAPI仕様
export type Locale = "ja" | "en";
type L10n = Record<Locale, string>;

const t = (ja: string, en: string): L10n => ({ ja, en });

export interface Parameter {
  name: string;
  type: string;
  in: "query" | "path";
  description: L10n;
  required?: boolean;
  defaultValue?: string;
}

export interface Endpoint {
  path: string;
  method: "GET";
  summary: L10n;
  description: L10n;
  parameters: Parameter[];
  /** 返却しうるエラーステータス */
  errors: number[];
}

export interface SchemaProperty {
  name: string;
  type: string;
  description: L10n;
}

const limit = (defaultValue: string): Parameter => ({
  name: "limit",
  type: "integer",
  in: "query",
  description: t("取得件数", "Number of records to retrieve"),
  defaultValue,
});
const offset: Parameter = {
  name: "offset",
  type: "integer",
  in: "query",
  description: t("取得開始位置", "Starting position"),
  defaultValue: "0",
};
const sort: Parameter = {
  name: "sort",
  type: "string",
  in: "query",
  description: t("ソート順 (asc/desc)", "Sort order (asc/desc)"),
};
const pathId = (name: string, ja: string, en: string): Parameter => ({
  name,
  type: "string",
  in: "path",
  description: t(ja, en),
  required: true,
});

export const apiInfo = {
  title: "MH-API",
  version: "v0.1.0",
  description: t("モンスターハンターAPI", "Monster Hunter API"),
  license: {
    name: "MIT License",
    url: "https://opensource.org/license/MIT",
  },
  baseUrl: "https://api.mh-api.com/v1",
};

export const endpoints: Endpoint[] = [
  {
    path: "/monsters",
    method: "GET",
    summary: t("モンスター検索（複数件）", "Search Monsters (Multiple)"),
    description: t(
      "モンスターを検索して、条件に合致するモンスターを複数件取得する",
      "Search for monsters and retrieve multiple monsters matching the criteria",
    ),
    parameters: [
      {
        name: "MonsterIds",
        type: "string",
        in: "query",
        description: t(
          "モンスターID (カンマ区切り)",
          "Monster IDs (comma-separated)",
        ),
      },
      {
        name: "MonsterName",
        type: "string",
        in: "query",
        description: t("モンスター名", "Monster name"),
      },
      {
        name: "UsageElement",
        type: "string",
        in: "query",
        description: t("使用属性", "Element used by the monster"),
      },
      {
        name: "WeaknessElement",
        type: "string",
        in: "query",
        description: t("弱点属性", "Weakness element"),
      },
      {
        name: "TribeName",
        type: "string",
        in: "query",
        description: t("種族名", "Tribe name"),
      },
      {
        name: "FieldName",
        type: "string",
        in: "query",
        description: t("フィールド名", "Field name"),
      },
      {
        name: "ProductName",
        type: "string",
        in: "query",
        description: t("作品名", "Title (game) name"),
      },
      limit("100"),
      offset,
      sort,
    ],
    errors: [400, 404, 500],
  },
  {
    path: "/monsters/{id}",
    method: "GET",
    summary: t("モンスター検索（1件）", "Search Monster (Single)"),
    description: t(
      "モンスターを検索して、条件に合致するモンスターを1件取得する",
      "Search for a monster and retrieve a single monster matching the criteria",
    ),
    parameters: [pathId("id", "モンスターID", "Monster ID")],
    errors: [400, 404, 500],
  },
  {
    path: "/items",
    method: "GET",
    summary: t("アイテム一覧", "List Items"),
    description: t(
      "アイテムを検索して一覧を取得する（名前・モンスターIDによる絞り込み・ページネーション対応）",
      "Search for items and retrieve a list (filter by name or monster ID, with pagination)",
    ),
    parameters: [
      {
        name: "name",
        type: "string",
        in: "query",
        description: t("アイテム名（部分一致）", "Item name (partial match)"),
      },
      {
        name: "monster_id",
        type: "string",
        in: "query",
        description: t("モンスターID（完全一致）", "Monster ID (exact match)"),
      },
      limit("100"),
      offset,
    ],
    errors: [400, 500],
  },
  {
    path: "/items/{itemId}",
    method: "GET",
    summary: t("アイテム検索（1件）", "Search Item (Single)"),
    description: t(
      "アイテムを検索して、条件に合致するアイテムを1件取得する",
      "Search for an item and retrieve a single item matching the criteria",
    ),
    parameters: [pathId("itemId", "アイテムID", "Item ID")],
    errors: [400, 404, 500],
  },
  {
    path: "/items/monster/{monsterId}",
    method: "GET",
    summary: t("アイテム検索（モンスター別）", "Search Items (by Monster)"),
    description: t(
      "指定のモンスターから入手可能なアイテムの一覧を取得する",
      "Retrieve the list of items obtainable from the specified monster",
    ),
    parameters: [pathId("monsterId", "モンスターID", "Monster ID")],
    errors: [400, 404, 500],
  },
  {
    path: "/skills",
    method: "GET",
    summary: t("スキル一覧", "List Skills"),
    description: t(
      "スキルを検索して一覧を取得する（名前・説明文による絞り込み・ページネーション対応）",
      "Search for skills and retrieve a list (filter by name or description, with pagination)",
    ),
    parameters: [
      {
        name: "name",
        type: "string",
        in: "query",
        description: t("スキル名（部分一致）", "Skill name (partial match)"),
      },
      {
        name: "description",
        type: "string",
        in: "query",
        description: t("説明文（部分一致）", "Description (partial match)"),
      },
      limit("100"),
      offset,
    ],
    errors: [400, 500],
  },
  {
    path: "/skills/{skillId}",
    method: "GET",
    summary: t("スキル検索（1件）", "Search Skill (Single)"),
    description: t(
      "スキルを検索して、条件に合致するスキルを1件取得する",
      "Search for a skill and retrieve a single skill matching the criteria",
    ),
    parameters: [pathId("skillId", "スキルID", "Skill ID")],
    errors: [400, 404, 500],
  },
  {
    path: "/weapons",
    method: "GET",
    summary: t("武器検索（複数件）", "Search Weapons (Multiple)"),
    description: t(
      "指定されたクエリパラメータに基づいて武器のリストを返す",
      "Return a list of weapons based on the specified query parameters",
    ),
    parameters: [
      {
        name: "weapon_id",
        type: "string",
        in: "query",
        description: t("武器ID（完全一致）", "Weapon ID (exact match)"),
      },
      {
        name: "name",
        type: "string",
        in: "query",
        description: t("武器名", "Weapon name"),
      },
      limit("20"),
      offset,
      sort,
      {
        name: "order",
        type: "integer",
        in: "query",
        description: t(
          "ソート順 (0:昇順, 1:降順)",
          "Sort direction (0: ascending, 1: descending)",
        ),
      },
    ],
    errors: [400, 500],
  },
  {
    path: "/armors",
    method: "GET",
    summary: t("防具一覧", "List Armors"),
    description: t(
      "防具を検索して一覧を返す（名前・スキル名・スロットによる絞り込み・ページネーション対応）",
      "Search for armors and return a list (filter by name, skill name or slot, with pagination)",
    ),
    parameters: [
      {
        name: "name",
        type: "string",
        in: "query",
        description: t("防具名（部分一致）", "Armor name (partial match)"),
      },
      {
        name: "skill_name",
        type: "string",
        in: "query",
        description: t("スキル名（部分一致）", "Skill name (partial match)"),
      },
      {
        name: "slot",
        type: "string",
        in: "query",
        description: t("スロット（完全一致）", "Slot (exact match)"),
      },
      limit("100"),
      offset,
      sort,
    ],
    errors: [400, 500],
  },
  {
    path: "/armors/{id}",
    method: "GET",
    summary: t("防具詳細", "Armor Detail"),
    description: t(
      "指定されたIDの防具の詳細を返す",
      "Return the details of the armor with the specified ID",
    ),
    parameters: [pathId("id", "防具ID", "Armor ID")],
    errors: [400, 404, 500],
  },
  {
    path: "/health",
    method: "GET",
    summary: t("ヘルスチェック", "Health Check"),
    description: t(
      "システムが稼働しているか確認する",
      "Check whether the system is running",
    ),
    parameters: [],
    errors: [],
  },
  {
    path: "/health/db",
    method: "GET",
    summary: t("DBヘルスチェック", "DB Health Check"),
    description: t(
      "データベースへの接続を確認する",
      "Check the connection to the database",
    ),
    parameters: [],
    errors: [500],
  },
];

const p = (
  name: string,
  type: string,
  ja: string,
  en: string,
): SchemaProperty => ({
  name,
  type,
  description: t(ja, en),
});

export const schemas: Record<string, SchemaProperty[]> = {
  monster: [
    p("monster_id", "string", "モンスターID", "Monster ID"),
    p("name", "string", "モンスター名", "Monster name"),
    p("name_en", "string", "モンスター名（英語）", "Monster name (English)"),
    p("another_name", "string", "モンスター別名", "Monster alternative name"),
    p("category", "string", "モンスターのカテゴリ", "Monster category"),
    p("description", "string", "モンスターの説明", "Monster description"),
    p("element", "string", "モンスターの属性", "Monster element"),
    p(
      "location",
      "array<string>",
      "モンスターの出現場所",
      "Locations where the monster appears",
    ),
    p("title", "array<string>", "登場作品", "Titles the monster appears in"),
    p("image_url", "string", "モンスター画像URL", "Monster image URL"),
    p(
      "ranking",
      "array<Object>",
      "人気投票ランキング (ranking, vote_year)",
      "Popularity ranking (ranking, vote_year)",
    ),
    p(
      "bgm",
      "array<Object>",
      "モンスターのBGM (name, url)",
      "Monster BGM (name, url)",
    ),
    p("first_weak_attack", "string", "最有効弱点", "Most effective weakness"),
    p(
      "second_weak_attack",
      "string",
      "2番目に有効な弱点",
      "Second most effective weakness",
    ),
    p("first_weak_element", "string", "最有効属性", "Most effective element"),
    p(
      "second_weak_element",
      "string",
      "2番目に有効な属性",
      "Second most effective element",
    ),
    p(
      "weakness_attack",
      "array<Object>",
      "弱点肉質（物理）(slashing, blow, bullet)",
      "Weakness (physical) (slashing, blow, bullet)",
    ),
    p(
      "weakness_element",
      "array<Object>",
      "弱点肉質（属性）(fire, water, thunder, ice, dragon)",
      "Weakness (element) (fire, water, thunder, ice, dragon)",
    ),
  ],
  item: [
    p("item_id", "string", "アイテムID", "Item ID"),
    p("item_name", "string", "アイテム名", "Item name"),
  ],
  skill: [
    p("id", "string", "スキルID", "Skill ID"),
    p("name", "string", "スキル名", "Skill name"),
    p("description", "string", "スキルの説明", "Skill description"),
    p(
      "level",
      "array<Object>",
      "スキルレベルごとの効果",
      "Effect for each skill level",
    ),
  ],
  weapon: [
    p("weapon_id", "string", "武器ID", "Weapon ID"),
    p("name", "string", "武器名", "Weapon name"),
    p("attack", "string", "攻撃力", "Attack"),
    p("critical", "string", "会心率", "Critical rate"),
    p("element_attack", "string", "属性攻撃", "Element attack"),
    p("sharpness", "string", "斬れ味", "Sharpness"),
    p("rare", "string", "レア度", "Rarity"),
    p("description", "string", "武器の説明", "Weapon description"),
    p("image_url", "string", "武器画像URL", "Weapon image URL"),
  ],
  armor: [
    p("id", "string", "防具ID", "Armor ID"),
    p("name", "string", "防具名", "Armor name"),
    p("slot", "string", "スロット", "Slot"),
    p("defense", "integer", "防御力", "Defense"),
    p(
      "resistance",
      "Object",
      "耐性 (fire, water, ice, lightning, dragon)",
      "Resistance (fire, water, ice, lightning, dragon)",
    ),
    p("skills", "array<Object>", "発動スキル (id, name)", "Skills (id, name)"),
    p(
      "required",
      "array<Object>",
      "必要素材 (id, name)",
      "Required materials (id, name)",
    ),
  ],
};

export const errorStatuses: Record<number, L10n> = {
  400: t(
    "Bad Request - リクエストが不正です",
    "Bad Request - The request is invalid",
  ),
  404: t(
    "Not Found - リソースが見つかりません",
    "Not Found - The resource was not found",
  ),
  500: t(
    "Internal Server Error - サーバー内部エラー",
    "Internal Server Error - An internal server error occurred",
  ),
};

export const labels = {
  apiInfo: t("API情報", "API Information"),
  version: t("バージョン", "Version"),
  license: t("ライセンス", "License"),
  licenseUrl: t("ライセンスURL", "License URL"),
  baseUrl: t("ベースURL", "Base URL"),
  endpoints: t("エンドポイント", "Endpoints"),
  parameters: t("パラメータ", "Parameters"),
  name: t("名前", "Name"),
  location: t("場所", "Location"),
  type: t("タイプ", "Type"),
  required: t("必須", "Required"),
  defaultValue: t("デフォルト", "Default"),
  description: t("説明", "Description"),
  yes: t("はい", "Yes"),
  no: t("いいえ", "No"),
  errorsLabel: t("エラー", "Errors"),
  schemas: t("レスポンススキーマ", "Response Schemas"),
  property: t("プロパティ", "Property"),
  errorSection: t("エラーレスポンス", "Error Responses"),
  statusCode: t("ステータスコード", "Status Code"),
  errorBody: t(
    'エラー時のレスポンスボディは {"message": "..."} 形式です。',
    'Error responses have the body {"message": "..."}.',
  ),
};
