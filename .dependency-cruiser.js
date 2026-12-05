module.exports = {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      from: {},
      to: { circular: true, dependencyTypesNot: ["type-only"] },
    },
    {
      name: "no-shared-to-app",
      severity: "error",
      from: { path: "^packages/" },
      to: { path: "^apps/" },
    },
    {
      name: "no-unresolvable",
      severity: "error",
      from: { pathNot: "^apps/web/src/routes/__root\\.tsx$" },
      to: { couldNotResolve: true },
    },
    {
      name: "no-unresolvable-root-imports",
      severity: "error",
      from: { path: "^apps/web/src/routes/__root\\.tsx$" },
      to: {
        couldNotResolve: true,
        pathNot: "^@workspace/ui/globals\\.css\\?url$",
      },
    },
  ],
  options: {
    exclude: { path: "(^|/)dist/" },
    doNotFollow: { path: "node_modules" },
    tsConfig: { fileName: "apps/web/tsconfig.json" },
    enhancedResolveOptions: {
      conditionNames: ["import", "require", "node", "default", "types"],
      exportsFields: ["exports"],
      extensions: [".tsx", ".ts", ".jsx", ".js", ".css"],
      mainFields: ["main", "types", "typings"],
    },
  },
}
