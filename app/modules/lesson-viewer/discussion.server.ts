/** A lesson's Questions & Discussion thread, read and rendered for the page. */
export {
  getCommentById,
  getLessonThread,
  renderThread,
} from "./lib/discussion.server";
export type { CommentAuthor, ThreadComment } from "./lib/discussion.server";
