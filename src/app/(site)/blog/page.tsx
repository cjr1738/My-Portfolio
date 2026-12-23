import Breadcrumb from "@/components/Breadcrumb";

export default function BlogPage() {
  return (
    <>
      <Breadcrumb pageTitle="Blog" />
      <section className="mx-auto max-w-[1170px] px-4 pb-20 pt-20 sm:px-8">
        <p>There are no blog posts available.</p>
      </section>
    </>
  );
}
