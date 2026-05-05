<script setup lang="ts">
import { ref, onMounted } from 'vue'
import ProductCatalog from './components/ProductCatalog.vue'
import FarmerDashboard from './components/FarmerDashboard.vue'
import ExpertAdvice from './components/ExpertAdvice.vue'
import AuthModal from './components/AuthModal.vue'
import ReloadPrompt from './components/ReloadPrompt.vue'
import { authService } from './services/authService'
import type { User } from 'firebase/auth'

const isMenuOpen = ref(false)
const currentView = ref('hero') // 'hero', 'catalog', 'dashboard'
const showAuthModal = ref(false)
const currentUser = ref<User | null>(null)

onMounted(() => {
  authService.onAuthChange((user) => {
    currentUser.value = user
    console.log('Utilisateur actuel:', user?.phoneNumber)
  })
})

const handleLogout = async () => {
  await authService.logout()
  currentView.value = 'hero'
  isMenuOpen.value = false
}

const setView = (view: 'hero' | 'catalog' | 'dashboard' | 'expert') => {
  currentView.value = view
  isMenuOpen.value = false
}

const isActiveView = (view: 'hero' | 'catalog' | 'dashboard' | 'expert') => currentView.value === view

const roles = [
  { title: 'Agriculteur', desc: 'Vendez vos récoltes et accédez aux conseils d\'experts.', icon: '🌱', action: () => currentView.value = 'dashboard' },
  { title: 'Acheteur', desc: 'Trouvez les meilleurs produits locaux en circuit court.', icon: '🛒', action: () => currentView.value = 'catalog' },
  { title: 'Expert', desc: 'Partagez votre savoir et accompagnez les producteurs.', icon: '👨‍🔬', action: () => currentView.value = 'expert' },
  { title: 'Transporteur', desc: 'Assurez la logistique du champ à l\'assiette.', icon: '🚛', action: () => {} }
]
</script>

<template>
  <div class="app-wrapper">
    <!-- Navigation -->
    <nav class="glass nav">
      <div class="container nav-content">
        <div class="logo" @click="setView('hero')" style="cursor: pointer">
          <span class="logo-icon">🌿</span>
          <span class="logo-text">AgriLink<span class="togo">Togo</span></span>
        </div>
        
        <div class="nav-links" :class="{ 'is-open': isMenuOpen }">
          <a href="#" :class="{ active: isActiveView('hero') }" @click.prevent="setView('hero')">Accueil</a>
          <a href="#" :class="{ active: isActiveView('catalog') }" @click.prevent="setView('catalog')">Marche</a>
          <a href="#" :class="{ active: isActiveView('expert') }" @click.prevent="setView('expert')">Conseils</a>
          <a href="#" :class="{ active: isActiveView('dashboard') }" @click.prevent="setView('dashboard')">Dashboard</a>
          <a href="#ussd">USSD</a>
          <div v-if="currentUser" class="user-profile">
            <span class="phone-display">{{ currentUser.phoneNumber }}</span>
            <button class="btn-logout" @click="handleLogout">Déconnexion</button>
          </div>
          <button v-else class="btn-primary" @click="showAuthModal = true">S'inscrire</button>
        </div>

        <button class="menu-toggle" @click="isMenuOpen = !isMenuOpen" :aria-expanded="isMenuOpen" aria-label="Ouvrir le menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="main-content">
      <!-- Hero Section -->
      <section v-if="currentView === 'hero'" id="accueil" class="hero reveal">
        <div class="container hero-grid">
          <div class="hero-text">
            <span class="badge">Le futur de l'agriculture togolaise</span>
            <h1>Connectez-vous à la terre, <span class="gradient-text">partout au Togo.</span></h1>
            <p>La première plateforme intégrée qui relie les agriculteurs ruraux, les experts et les consommateurs par Web, Mobile et USSD.</p>
            
            <div class="hero-btns">
              <button class="btn-primary" @click="setView('catalog')">Démarrer maintenant</button>
              <button class="btn-secondary" @click="setView('expert')">Voir comment ca marche</button>
            </div>

            <div class="hero-stats">
              <div class="stat-item">
                <strong>*123#</strong>
                <span>Accès USSD</span>
              </div>
              <div class="stat-item">
                <strong>24/7</strong>
                <span>Support Expert</span>
              </div>
            </div>
          </div>
          
          <div class="hero-image">
            <div class="image-blob"></div>
            <img src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=800&auto=format&fit=crop" alt="Agriculture Togo" />
          </div>
        </div>
      </section>

      <!-- Roles / Services (Visible only on Hero) -->
      <section v-if="currentView === 'hero'" id="services" class="roles-section reveal">
        <div class="container">
          <div class="section-header">
            <h2>Une solution pour chaque acteur</h2>
            <p>AgriLink accompagne tous les acteurs de la chaîne de valeur agricole.</p>
          </div>

          <div class="roles-grid">
            <div v-for="role in roles" :key="role.title" class="card role-card" @click="role.action()" style="cursor: pointer">
              <div class="role-icon">{{ role.icon }}</div>
              <h3>{{ role.title }}</h3>
              <p>{{ role.desc }}</p>
              <a href="#" class="role-link" @click.prevent="role.action()">En savoir plus →</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Catalog View -->
      <section v-if="currentView === 'catalog'" class="container reveal">
        <ProductCatalog />
      </section>

      <!-- Dashboard View -->
      <section v-if="currentView === 'dashboard'" class="container reveal">
        <FarmerDashboard />
      </section>

      <!-- Expert View -->
      <section v-if="currentView === 'expert'" class="container reveal">
        <ExpertAdvice />
      </section>
    </main>

    <!-- USSD Highlight -->
    <section v-if="currentView === 'hero'" id="ussd" class="ussd-section">
      <div class="container ussd-card glass">
        <div class="ussd-content">
          <h2>Pas besoin de smartphone.</h2>
          <p>Parce que la technologie doit être accessible à tous, AgriLink est disponible par USSD. Les agriculteurs de Bassar à Kara peuvent gérer leurs ventes sans internet.</p>
          <div class="ussd-code">Composez le <span>*123#</span></div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container footer-content">
        <div class="footer-info">
          <div class="logo">
            <span class="logo-icon">🌿</span>
            <span class="logo-text">AgriLink<span class="togo">Togo</span></span>
          </div>
          <p>Moderniser l'agriculture, valoriser le producteur.</p>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 AgriLink Togo. Tous droits réservés.</p>
        </div>
      </div>
    </footer>

    <!-- Auth Modal -->
    <AuthModal 
      v-if="showAuthModal" 
      @close="showAuthModal = false" 
      @success="() => { /* Actions après connexion */ }"
    />

    <!-- PWA Updates -->
    <ReloadPrompt />

    <button v-if="isMenuOpen" class="mobile-overlay" @click="isMenuOpen = false" aria-label="Fermer le menu"></button>

    <!-- Support Flottant -->
    <button class="floating-support" @click="currentView = 'expert'">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
      <span class="support-text">Expert 24/7</span>
    </button>
  </div>
</template>

<style scoped>
.app-wrapper {
  overflow-x: hidden;
}

.main-content {
  padding-top: 100px;
  min-height: calc(100vh - 180px);
}

.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: 80px;
  display: flex;
  align-items: center;
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: 700;
  font-family: var(--font-heading);
}

.logo-text {
  color: var(--primary);
}

.logo-text .togo {
  color: var(--secondary);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links a {
  font-weight: 500;
  font-size: 0.95rem;
  padding-bottom: 0.2rem;
  border-bottom: 2px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.nav-links a:hover {
  color: var(--primary);
}

.nav-links a.active {
  color: var(--primary);
  border-bottom-color: var(--secondary);
}

.menu-toggle {
  display: none;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--border);
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
}

.menu-toggle span {
  display: block;
  width: 18px;
  height: 2px;
  background: var(--primary);
  border-radius: 2px;
}

.hero {
  padding-top: 160px;
  padding-bottom: 80px;
  background: radial-gradient(circle at top right, rgba(140, 179, 105, 0.1), transparent);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 4rem;
  align-items: center;
}

.badge {
  display: inline-block;
  background: rgba(45, 90, 39, 0.1);
  color: var(--primary);
  padding: 0.5rem 1rem;
  border-radius: 100px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

h1 {
  font-size: 4rem;
  margin-bottom: 1.5rem;
}

.hero-text p {
  font-size: 1.25rem;
  color: var(--text-muted);
  margin-bottom: 2.5rem;
  max-width: 600px;
}

.hero-btns {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.hero-stats {
  display: flex;
  gap: 3rem;
}

.stat-item strong {
  display: block;
  font-size: 1.5rem;
  color: var(--primary);
}

.stat-item span {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.hero-image {
  position: relative;
}

.hero-image img {
  width: 100%;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  position: relative;
  z-index: 1;
}

.image-blob {
  position: absolute;
  top: -20px;
  right: -20px;
  width: 100%;
  height: 100%;
  background: var(--secondary);
  border-radius: var(--radius-lg);
  opacity: 0.2;
  z-index: 0;
}

.roles-section {
  padding: 100px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-header h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.roles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.role-card {
  text-align: center;
}

.role-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
}

.role-link {
  display: inline-block;
  margin-top: 1.5rem;
  color: var(--primary);
  font-weight: 600;
}

.ussd-section {
  padding-bottom: 100px;
}

.ussd-card {
  padding: 4rem;
  border-radius: var(--radius-lg);
  text-align: center;
  background: linear-gradient(135deg, rgba(45, 90, 39, 0.05), rgba(140, 179, 105, 0.1));
}

.ussd-card h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.ussd-card p {
  max-width: 800px;
  margin: 0 auto 2rem;
  font-size: 1.1rem;
}

.ussd-code {
  display: inline-block;
  background: var(--primary);
  color: white;
  padding: 1rem 2rem;
  border-radius: var(--radius-md);
  font-size: 2rem;
  font-weight: 700;
  font-family: var(--font-mono);
}

.ussd-code span {
  color: var(--cta);
}

.footer {
  padding: 60px 0 30px;
  background: white;
  border-top: 1px solid var(--border);
}

.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.footer-bottom {
  border-top: 1px solid var(--border);
  width: 100%;
  padding-top: 20px;
  text-align: center;
  font-size: 0.9rem;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .hero-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-text p {
    margin-left: auto;
    margin-right: auto;
  }
  
  .hero-btns {
    justify-content: center;
  }
  
  .hero-stats {
    justify-content: center;
  }
  
  h1 {
    font-size: 2.5rem;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 88px;
    left: 4%;
    width: 92%;
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-md);
    padding: 1rem;
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;
    z-index: 1002;
  }

  .nav-links a,
  .nav-links .btn-primary {
    width: 100%;
    text-align: center;
    padding: 0.55rem;
    border-bottom: none;
    border-radius: 8px;
  }

  .nav-links a.active {
    background: rgba(45, 90, 39, 0.08);
  }

  .nav-links.is-open {
    display: flex;
  }

  .user-profile {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }
  
  .ussd-card {
    padding: 2rem;
  }
  
  .ussd-code {
    font-size: 1.5rem;
  }
}

.floating-support {
  position: fixed;
  bottom: 2rem;
  left: 2rem;
  background: var(--primary);
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 100px;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.mobile-overlay {
  position: fixed;
  inset: 0;
  border: none;
  background: rgba(26, 28, 25, 0.18);
  z-index: 1001;
}

.floating-support:hover {
  transform: scale(1.05) translateY(-5px);
  background: var(--primary-light);
}

.support-icon {
  font-size: 1.5rem;
}

.support-text {
  font-weight: 600;
  font-size: 0.9rem;
}
.user-profile {
  display: flex;
  align-items: center;
  gap: 15px;
}

.phone-display {
  font-weight: 600;
  color: var(--forest);
  font-size: 0.9rem;
}

.btn-logout {
  background: var(--bg-soft);
  color: var(--forest);
  border: 1px solid var(--border);
  padding: 8px 15px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.85rem;
  transition: all 0.3s ease;
}

.btn-logout:hover {
  background: #fdf2e9;
  border-color: var(--clay);
  color: var(--clay);
}
</style>
