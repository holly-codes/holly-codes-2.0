import {
    type RouteConfig,
    route,
  } from "@react-router/dev/routes";

export default [
    route("/about", "./routes/About.tsx"),
    // * matches all URLs, the ? makes it optional so it will match / as well
    route("*?", "Catchall.tsx"),
  ] satisfies RouteConfig;
// export default [
//   {
//     path: "/",
//     file: "./routes/Layout",
//     children: [
//       {
//         index: true,
//         file: "./routes/Home",
//       },
//       {
//         path: "about",
//         file: "./routes/About",
//       },
//       {
//         path: "projects",
//         file: "./routes/Projects",
//       },
//       {
//         path: "resume",
//         file: "./routes/Resume",
//       }
//     //   {
//     //     path: "todos",
//     //     lazy: () => import("./routes/todos").then(convert),
//     //     children: [
//     //       {
//     //         path: ":id",
//     //         lazy: () =>
//     //           import("./routes/todo").then(convert),
//     //       },
//     //     ],
//     //   },
//     ],
//   },
// ] satisfies RouteConfig;
