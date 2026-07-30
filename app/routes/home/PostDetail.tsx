import { useUiStore } from '@/stores';
import type { Post } from '@/api';
import { CloseButton, Detail, DetailBody, DetailTitle } from './styles';

/**
 * Reads `closeDialog` from the Zustand store directly — no prop drilling needed.
 * The post data itself comes from TanStack Query (passed as a prop), keeping
 * Zustand responsible only for UI state (which panel is open).
 */
export function PostDetail({ post }: { post: Post | null }) {
  const closeDialog = useUiStore((s) => s.closeDialog);

  if (!post) return null;

  return (
    <Detail>
      <DetailTitle>{post.title}</DetailTitle>
      <DetailBody>{post.body}</DetailBody>
      <CloseButton onClick={closeDialog}>Close</CloseButton>
    </Detail>
  );
}
