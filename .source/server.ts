// @ts-nocheck
import * as __fd_glob_6 from "../content/docs/mobile/button.mdx?collection=docs"
import * as __fd_glob_5 from "../content/docs/web/button.mdx?collection=docs"
import * as __fd_glob_4 from "../content/docs/index.mdx?collection=docs"
import * as __fd_glob_3 from "../content/docs/get-started.mdx?collection=docs"
import * as __fd_glob_2 from "../content/docs/components.mdx?collection=docs"
import * as __fd_glob_1 from "../content/docs/cli.mdx?collection=docs"
import { default as __fd_glob_0 } from "../content/docs/meta.json?collection=docs"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>({"doc":{"passthroughs":["extractedReferences"]}});

export const docs = await create.docs("docs", "content/docs", {"meta.json": __fd_glob_0, }, {"cli.mdx": __fd_glob_1, "components.mdx": __fd_glob_2, "get-started.mdx": __fd_glob_3, "index.mdx": __fd_glob_4, "web/button.mdx": __fd_glob_5, "mobile/button.mdx": __fd_glob_6, });