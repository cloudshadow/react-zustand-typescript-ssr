/** Desktop view. Paired with `mobile.tsx` (D20). */
import { usePosts } from '@/queries';
import { useUiStore } from '@/stores';
import { Item, Layout, List, Section, Title } from './styles';
import { PostDetail } from './PostDetail';

export default function HomeDesktop() {
  const { data, isPending, isError } = usePosts();

  // Zustand: read selected post id and the action to open it.
  // activeDialog is a generic "which panel is open" slot — here we use the
  // post id as the identifier. closeDialog lives in PostDetail.
  const activeDialog = useUiStore((s) => s.activeDialog);
  const openDialog = useUiStore((s) => s.openDialog);

  const selectedPost = data?.find((p) => String(p.id) === activeDialog) ?? null;

  return (
    <Section data-variant="desktop">
      <Title>Latest Posts</Title>
      {isPending ? <p>Loading…</p> : null}
      {isError ? <p>Could not load posts.</p> : null}
      <Layout data-has-detail={String(Boolean(selectedPost))}>
        <List>
          {data?.map((post) => (
            <Item
              key={post.id}
              data-active={String(activeDialog === String(post.id))}
              onClick={() => openDialog(String(post.id))}
            >
              <strong>#{post.id}</strong> — {post.title}
            </Item>
          ))}
        </List>
        <PostDetail post={selectedPost} />
      </Layout>
    </Section>
  );
}
