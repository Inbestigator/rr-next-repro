import React from "react";

export function GET() {
  // @ts-expect-error It's not on the type
  console.log(React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE);
  return new Response();
}
