import React, { useRef, useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Nav from './components/Nav';
import MobileMenu from './components/MobileMenu';
import Modal from './components/PostModal';
import PostsGrid from './components/PostGrid';
import { usePosts } from './hooks/usePosts';
import { useStickyNav } from './hooks/useStickyNav';
import { IPost } from './shared/types/IPost';

const App: React.FC = () => {
  const headerRef = useRef<HTMLElement>(null);

  const { filteredPosts, searchTerm, setSearchTerm } = usePosts();
  const { isSticky, isNavVisible } = useStickyNav(headerRef);

  const [selectedPost, setSelectedPost] = useState<IPost | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => {
      const next = !prev;
      if (next) document.body.classList.add('mobile-menu-open');
      else document.body.classList.remove('mobile-menu-open');
      return next;
    });
  };

  const closeModal = () => {
    setSelectedPost(null);
    document.body.classList.remove('modal-open');
  };

  useEffect(() => {
    return () => {
      document.body.classList.remove('modal-open', 'mobile-menu-open');
    };
  }, []);

  return (
    <div className="app">
      <Header
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        toggleMobileMenu={toggleMobileMenu}
      />

      <Nav isSticky={isSticky} isNavVisible={isNavVisible} />

      <main className="main main__container">
        <PostsGrid
          posts={filteredPosts}
          onPostClick={(post) => {
            setSelectedPost(post);
            document.body.classList.add('modal-open');
          }}
        />
      </main>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={toggleMobileMenu} />

      {selectedPost && <Modal post={selectedPost} closeModal={closeModal} />}
    </div>
  );
};

export default App;
