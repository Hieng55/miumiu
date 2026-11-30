# Project workflow

- After every source-code or content change, run `npm.cmd run build` before considering the task complete.
- This project uses Next.js static export (`output: "export"`). Confirm that the production build updates the tracked `out/` directory.
- Include the relevant generated changes in `out/` in the same commit as the source changes, and push them together when the user asks to push.
- If the build fails, do not claim that `out/` is current. Report the failure and fix it when it is within the task scope.
