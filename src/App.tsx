/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plus, 
  ChevronRight, 
  ShoppingCart, 
  Search, 
  User, 
  Settings, 
  HelpCircle, 
  RefreshCw, 
  Utensils, 
  Package, 
  Compass,
  Sparkles,
  Eye,
  Check,
  Mail,
  Image as ImageIcon,
  Map,
  ArrowRight,
  X,
  ArrowLeft,
  Percent,
  Camera,
  Phone,
  MessageSquare,
  Play,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type WidgetType = 'Replenishment' | 'Meal Trigger' | 'Smart Bundle' | 'Discovery';

interface CartItem {
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  qty: string;
}

interface WidgetVariation {
  id: string;
  type: WidgetType;
  title: string;
  subtitle?: string;
  image: string;
  cta: string;
  cartItems: CartItem[];
}

// --- Constants ---

const LOGO_URL = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='25' fill='%231A3C34'/%3E%3Ctext x='50' y='48' text-anchor='middle' fill='white' font-family='system-ui, sans-serif' font-weight='900' font-size='18' letter-spacing='-0.5'%3EFIRST%3C/text%3E%3Ctext x='50' y='68' text-anchor='middle' fill='white' font-family='system-ui, sans-serif' font-weight='900' font-size='18' letter-spacing='-0.5'%3ECLUB%3C/text%3E%3C/svg%3E";

const VARIATIONS: WidgetVariation[] = [
  // --- MEAL TRIGGERS ---
  {
    id: 'pasta',
    type: 'Meal Trigger',
    title: "Pasta mood tonight?",
    subtitle: '5 items needed',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍝</text></svg>",
    cta: 'Add 5 items',
    cartItems: [
      { name: 'Spaghetti Pasta', price: 100, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍝</text></svg>", qty: '500g' },
      { name: 'Fresh Cream', price: 80, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥛</text></svg>", qty: '200ml' },
      { name: 'Garlic', price: 20, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧄</text></svg>", qty: '100g' },
      { name: 'Parmesan Cheese', price: 200, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧀</text></svg>", qty: '100g' },
      { name: 'Button Mushrooms', price: 120, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍄</text></svg>", qty: '200g' }
    ]
  },
  {
    id: 'dal',
    type: 'Meal Trigger',
    title: "Dal-chawal in 20 mins?",
    subtitle: '4 items needed',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍛</text></svg>",
    cta: 'Add ingredients',
    cartItems: [
      { name: 'Toor Dal', price: 150, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥣</text></svg>", qty: '1kg' },
      { name: 'Basmati Rice', price: 180, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍚</text></svg>", qty: '1kg' },
      { name: 'Ghee', price: 300, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧈</text></svg>", qty: '500ml' },
      { name: 'Jeera', price: 50, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🌿</text></svg>", qty: '100g' }
    ]
  },
  {
    id: 'salad',
    type: 'Meal Trigger',
    title: "Light dinner today?",
    subtitle: '5 items needed',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥗</text></svg>",
    cta: 'View recipe',
    cartItems: [
      { name: 'Lettuce Mix', price: 150, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥗</text></svg>", qty: '200g' },
      { name: 'Avocado', price: 200, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥑</text></svg>", qty: '1 pc' },
      { name: 'Cherry Tomatoes', price: 100, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍅</text></svg>", qty: '250g' },
      { name: 'Feta Cheese', price: 250, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧀</text></svg>", qty: '150g' },
      { name: 'Pumpkin Seeds', price: 120, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🎃</text></svg>", qty: '100g' }
    ]
  },
  {
    id: 'noodles',
    type: 'Meal Trigger',
    title: "Quick noodles fix?",
    subtitle: '4 items ready',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍜</text></svg>",
    cta: 'Add all',
    cartItems: [
      { name: 'Hakka Noodles', price: 60, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍜</text></svg>", qty: '200g' },
      { name: 'Spring Onion', price: 25, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧅</text></svg>", qty: '1 bunch' },
      { name: 'Bell Pepper', price: 40, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🫑</text></svg>", qty: '1 pc' },
      { name: 'Soy Sauce', price: 50, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍶</text></svg>", qty: '200ml' }
    ]
  },
  {
    id: 'pizza',
    type: 'Meal Trigger',
    title: "Pizza night calling?",
    subtitle: '5 items needed',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍕</text></svg>",
    cta: 'Add kit',
    cartItems: [
      { name: 'Pizza Base', price: 80, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍕</text></svg>", qty: '2 pcs' },
      { name: 'Mozzarella Cheese', price: 220, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧀</text></svg>", qty: '200g' },
      { name: 'Pizza Sauce', price: 100, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥫</text></svg>", qty: '200g' },
      { name: 'Mushrooms', price: 80, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍄</text></svg>", qty: '200g' },
      { name: 'Bell Pepper', price: 40, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🫑</text></svg>", qty: '1 pc' }
    ]
  },

  // --- SMART BUNDLES ---
  {
    id: 'veggies',
    type: 'Smart Bundle',
    title: "Your weekly veggies, sorted",
    subtitle: '6 items ready',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥦</text></svg>",
    cta: 'Add bundle',
    cartItems: [
      { name: 'Tomatoes', price: 40, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍅</text></svg>", qty: '1kg' },
      { name: 'Onions', price: 30, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧅</text></svg>", qty: '1kg' },
      { name: 'Potatoes', price: 30, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥔</text></svg>", qty: '1kg' },
      { name: 'Spinach', price: 20, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥬</text></svg>", qty: '200g' },
      { name: 'Cucumbers', price: 25, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥒</text></svg>", qty: '500g' },
      { name: 'Carrots', price: 30, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥕</text></svg>", qty: '500g' }
    ]
  },
  {
    id: 'breakfast',
    type: 'Smart Bundle',
    title: "Breakfast essentials ready?",
    subtitle: '5 items ready',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍳</text></svg>",
    cta: 'Add all',
    cartItems: [
      { name: 'Milk', price: 60, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥛</text></svg>", qty: '1L' },
      { name: 'Eggs', price: 120, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥚</text></svg>", qty: '6 pcs' },
      { name: 'Bread', price: 50, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍞</text></svg>", qty: '1 loaf' },
      { name: 'Butter', price: 100, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧈</text></svg>", qty: '200g' },
      { name: 'Bananas', price: 40, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍌</text></svg>", qty: '6 pcs' }
    ]
  },
  {
    id: 'smoothie',
    type: 'Smart Bundle',
    title: "Smoothie starter pack",
    subtitle: '5 items ready',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥤</text></svg>",
    cta: 'Add bundle',
    cartItems: [
      { name: 'Bananas', price: 40, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍌</text></svg>", qty: '6 pcs' },
      { name: 'Frozen Berries', price: 300, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🫐</text></svg>", qty: '200g' },
      { name: 'Greek Yogurt', price: 150, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥣</text></svg>", qty: '200g' },
      { name: 'Chia Seeds', price: 100, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🌱</text></svg>", qty: '100g' },
      { name: 'Almond Milk', price: 200, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥛</text></svg>", qty: '1L' }
    ]
  },
  {
    id: 'snacks',
    type: 'Smart Bundle',
    title: "Snack stash running low?",
    subtitle: '4 items ready',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍿</text></svg>",
    cta: 'Refill now',
    cartItems: [
      { name: 'Healthy Master Mix Veg Chips', price: 109, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍟</text></svg>", qty: '30g' },
      { name: 'Lil Miss Cookies', price: 150, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍪</text></svg>", qty: '120g' },
      { name: 'Trail Mix', price: 200, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥜</text></svg>", qty: '100g' },
      { name: 'Orange Juice', price: 100, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧃</text></svg>", qty: '250ml' }
    ]
  },
  {
    id: 'protein',
    type: 'Smart Bundle',
    title: "Protein week starts here",
    subtitle: '5 items ready',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>💪</text></svg>",
    cta: 'Add set',
    cartItems: [
      { name: 'High Protein Milk', price: 88, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥛</text></svg>", qty: '250ml' },
      { name: 'Greek Yogurt', price: 150, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥣</text></svg>", qty: '200g' },
      { name: 'Eggs', price: 120, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥚</text></svg>", qty: '6 pcs' },
      { name: 'Peanut Butter', price: 320, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥜</text></svg>", qty: '500g' },
      { name: 'Nutrela Soya Chunks', price: 50, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥣</text></svg>", qty: '200g' }
    ]
  },

  // --- REPLENISHMENT ---
  {
    id: 'milk',
    type: 'Replenishment',
    title: "Milk’s probably gone",
    subtitle: 'Ready to add',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥛</text></svg>",
    cta: '+ Add',
    cartItems: [{ name: 'Provilac High Protein Milk', price: 88, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥛</text></svg>", qty: '250 ml' }]
  },
  {
    id: 'eggs',
    type: 'Replenishment',
    title: "Out of eggs already?",
    subtitle: 'Ready to add',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥚</text></svg>",
    cta: '+ Add',
    cartItems: [{ name: 'Farm Fresh Eggs', price: 120, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥚</text></svg>", qty: '6 pcs' }]
  },
  {
    id: 'bread',
    type: 'Replenishment',
    title: "Bread doesn’t last long…",
    subtitle: 'Ready to add',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍞</text></svg>",
    cta: '+ Add',
    cartItems: [{ name: 'Sourdough Bread Loaf', price: 95, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍞</text></svg>", qty: '400 g' }]
  },
  {
    id: 'bananas',
    type: 'Replenishment',
    title: "Bananas for the week?",
    subtitle: 'Ready to add',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍌</text></svg>",
    cta: '+ Add',
    cartItems: [{ name: 'Banana Robusta', price: 45, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍌</text></svg>", qty: '6 pcs' }]
  },
  {
    id: 'oil',
    type: 'Replenishment',
    title: "Running low on olive oil?",
    subtitle: 'Ready to add',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🫒</text></svg>",
    cta: '+ Add',
    cartItems: [{ name: 'Extra Virgin Olive Oil', price: 850, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🫒</text></svg>", qty: '500 ml' }]
  },

  // --- DISCOVERY ---
  {
    id: 'strawberries',
    type: 'Discovery',
    title: "Fresh strawberries just landed",
    subtitle: 'Fresh today',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍓</text></svg>",
    cta: 'Add',
    cartItems: [{ name: 'Fresh Strawberries', price: 160, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍓</text></svg>", qty: '200g' }]
  },
  {
    id: 'avocados',
    type: 'Discovery',
    title: "Perfect avocados today",
    subtitle: 'Ready to add',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥑</text></svg>",
    cta: 'Add',
    cartItems: [{ name: 'Hass Avocados', price: 250, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥑</text></svg>", qty: '2 pcs' }]
  },
  {
    id: 'cheese',
    type: 'Discovery',
    title: "Something new for your plate",
    subtitle: '3 items to explore',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧀</text></svg>",
    cta: 'Explore',
    cartItems: [
      { name: 'Brie Cheese', price: 450, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🧀</text></svg>", qty: '125g' },
      { name: 'Sourdough Crackers', price: 150, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍘</text></svg>", qty: '100g' },
      { name: 'Olives', price: 200, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🫒</text></svg>", qty: '200g' }
    ]
  },
  {
    id: 'dessert',
    type: 'Discovery',
    title: "Dessert today?",
    subtitle: '3 items ready',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍰</text></svg>",
    cta: 'Add',
    cartItems: [
      { name: 'Chocolate Mousse', price: 200, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍮</text></svg>", qty: '100g' },
      { name: 'Fresh Cream', price: 80, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥛</text></svg>", qty: '100ml' },
      { name: 'Berries', price: 150, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🫐</text></svg>", qty: '100g' }
    ]
  },
  {
    id: 'greens',
    type: 'Discovery',
    title: "Farm-fresh greens",
    subtitle: '4 items ready',
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥬</text></svg>",
    cta: 'Add',
    cartItems: [
      { name: 'Baby Spinach', price: 50, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥬</text></svg>", qty: '200g' },
      { name: 'Lettuce', price: 60, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥬</text></svg>", qty: '200g' },
      { name: 'Kale', price: 70, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥬</text></svg>", qty: '200g' },
      { name: 'Rocket Leaves', price: 80, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥬</text></svg>", qty: '200g' }
    ]
  }
];

// --- Components ---

const PhoneFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="relative w-full max-w-[320px] sm:max-w-[340px] aspect-[9/18] h-auto sm:h-[680px] bg-zinc-900 rounded-[40px] sm:rounded-[48px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] border-[12px] sm:border-[16px] border-zinc-900 overflow-hidden flex-shrink-0 ring-1 ring-white/10">
    {/* Screen Content */}
    <div className="h-full overflow-hidden bg-[#FDFDFB] rounded-[28px] sm:rounded-[32px]">
      {children}
    </div>
  </div>
);

const HomeWidget = ({ variation }: { variation: WidgetVariation }) => (
  <motion.div 
    key={variation.id}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="bg-white/80 backdrop-blur-md rounded-[24px] sm:rounded-[32px] p-4 sm:p-5 flex items-center gap-3 sm:gap-4 shadow-sm border border-zinc-200/50"
  >
    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-zinc-100 flex-shrink-0">
      <img 
        src={variation.image} 
        alt={variation.title} 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
        onError={(e) => {
          (e.target as HTMLImageElement).src = LOGO_URL;
        }}
      />
    </div>
    <div className="flex-1">
      <h3 className="text-xs sm:text-sm font-bold text-zinc-900 leading-tight mb-0.5">{variation.title}</h3>
      <p className="text-[9px] sm:text-[10px] text-zinc-400 font-medium mb-2 sm:mb-3">{variation.subtitle}</p>
      <button className="bg-[#1A3C34] text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold hover:bg-[#132c26] transition-colors">
        {variation.cta}
      </button>
    </div>
  </motion.div>
);

const LineWidget = ({ variation }: { variation: WidgetVariation }) => (
  <motion.div 
    key={`line-${variation.id}`}
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    className="bg-white/80 backdrop-blur-md rounded-2xl p-2.5 flex items-center gap-3 shadow-sm border border-zinc-200/50 mb-2 flex-shrink-0"
  >
    <div className="w-10 h-10 rounded-xl bg-[#F5F5F2] flex items-center justify-center overflow-hidden flex-shrink-0">
      <img 
        src={variation.image} 
        className="w-full h-full object-contain p-1" 
        alt="" 
        onError={(e) => {
          (e.target as HTMLImageElement).src = LOGO_URL;
        }}
      />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[11px] font-bold text-zinc-900 leading-tight line-clamp-2">{variation.title}</p>
    </div>
    <button className="w-7 h-7 rounded-full bg-[#1A3C34] flex items-center justify-center text-white flex-shrink-0 shadow-sm">
      <Plus size={14} />
    </button>
  </motion.div>
);

const AppIcon = ({ icon: Icon, label, color = "bg-white/60", image }: { icon?: any, label: string, color?: string, image?: string }) => (
  <div className="flex flex-col items-center gap-1.5">
    <div className={`w-12 sm:w-14 h-12 sm:h-14 ${color} backdrop-blur-md rounded-2xl flex items-center justify-center shadow-sm overflow-hidden`}>
      {image ? (
        <img src={image} alt={label} className="w-full h-full object-cover p-2.5" />
      ) : (
        <Icon size={20} className="text-zinc-600 sm:w-6 sm:h-6" />
      )}
    </div>
    <span className="text-[10px] font-medium text-zinc-600">{label}</span>
  </div>
);

interface CartItemRowProps {
  item: CartItem;
  isJustAdded?: boolean;
}

const CartItemRow: React.FC<CartItemRowProps> = ({ item, isJustAdded }) => (
  <motion.div 
    initial={isJustAdded ? { x: 20, opacity: 0 } : false}
    animate={{ x: 0, opacity: 1 }}
    className={`flex items-start gap-2 sm:gap-3 py-3 sm:py-4 ${isJustAdded ? 'bg-[#F1F5F4]/30 -mx-4 px-4' : ''}`}
  >
    <div className="w-[48px] h-[48px] sm:w-[68px] sm:h-[68px] rounded-[10px] sm:rounded-[12px] bg-[#F4F3ED] overflow-hidden flex-shrink-0 p-1 sm:p-1.5">
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-full h-full object-contain mix-blend-multiply" 
        referrerPolicy="no-referrer" 
        onError={(e) => {
          (e.target as HTMLImageElement).src = LOGO_URL;
        }}
      />
    </div>
    <div className="flex-1 min-w-0 pt-0.5">
      <h4 className="text-[12px] sm:text-[15px] font-medium text-zinc-900 leading-snug pr-1 sm:pr-2 line-clamp-2">{item.name}</h4>
      <p className="text-[10px] sm:text-[13px] text-zinc-500 mt-0.5 sm:mt-1">{item.qty}</p>
    </div>
    <div className="flex flex-col items-end gap-1 sm:gap-2 pt-0.5 flex-shrink-0">
      <div className="flex items-center justify-between w-[56px] sm:w-[76px] bg-white border border-zinc-200 px-1 sm:px-2 py-0.5 sm:py-1.5 rounded-full shadow-sm">
        <button className="text-zinc-600 font-light text-[10px] sm:text-sm leading-none flex items-center justify-center w-3 sm:w-4">−</button>
        <span className="text-[10px] sm:text-[13px] font-medium">1</span>
        <button className="text-zinc-600 font-light text-[10px] sm:text-sm leading-none flex items-center justify-center w-3 sm:w-4">+</button>
      </div>
      <div className="flex items-center gap-1 sm:gap-1.5">
        {item.originalPrice && (
          <span className="text-[10px] sm:text-[13px] text-zinc-500 line-through">₹{item.originalPrice}</span>
        )}
        <span className="text-[12px] sm:text-[15px] font-semibold text-zinc-900">₹{item.price}</span>
      </div>
    </div>
  </motion.div>
);

const ProductCardSmall = ({ name, price, originalPrice, image, weight }: { name: string, price: number, originalPrice: number, image: string, weight: string }) => (
  <div className="flex-shrink-0 w-[120px] sm:w-[130px]">
    <div className="relative aspect-square bg-[#F4F5ED] rounded-[16px] overflow-hidden mb-2">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover mix-blend-multiply" 
        referrerPolicy="no-referrer" 
        onError={(e) => {
          (e.target as HTMLImageElement).src = LOGO_URL;
        }}
      />
      <button className="absolute bottom-2 right-2 bg-white text-[#059669] px-3 py-1 rounded-lg text-xs font-bold shadow-sm border border-zinc-100">
        ADD
      </button>
    </div>
    <p className="text-[11px] sm:text-[12px] text-zinc-500 mb-0.5">{weight}</p>
    <h5 className="text-[13px] sm:text-[14px] font-medium text-zinc-900 leading-tight mb-1.5 line-clamp-2 h-9">{name}</h5>
    <div className="flex items-center gap-1.5">
      <span className="text-[13px] sm:text-[14px] font-bold text-zinc-900">₹{price}</span>
      {originalPrice && (
        <span className="text-[11px] sm:text-[12px] text-zinc-500 line-through">₹{originalPrice}</span>
      )}
    </div>
  </div>
);

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = 3000;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % VARIATIONS.length);
    }, interval);
    
    const startTime = Date.now();
    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      setProgress(Math.min(((elapsed % interval) / interval), 1));
    }, 50);

    return () => {
      clearInterval(timer);
      clearInterval(progressTimer);
    };
  }, [currentIndex]);

  const activeVariation = useMemo(() => VARIATIONS[currentIndex], [currentIndex]);

  const subtotal = useMemo(() => {
    return activeVariation.cartItems.reduce((acc, item) => acc + item.price, 0);
  }, [activeVariation]);

  return (
    <div className="h-screen bg-[#F5F5F2] font-sans text-zinc-900 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-16 md:h-20 bg-[#133d2B] flex items-center justify-between px-4 md:px-8 border-b border-white/10 flex-shrink-0 z-50">
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl overflow-hidden bg-white/10 p-1 flex-shrink-0">
            <img src={LOGO_URL} alt="FirstClub Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap">
            FirstClub <span className="hidden sm:inline font-light">Widget Lab</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href="https://jayrajmakhar.com/firstclub"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] sm:text-sm font-medium text-white hover:text-zinc-200 transition-colors bg-white/10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
          >
            <span className="hidden sm:inline">Go back to the </span>case study
            <ExternalLink size={14} className="sm:w-4 sm:h-4" />
          </a>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden">
        {/* Sidebar */}
        <aside className="w-full md:w-80 bg-white border-b md:border-b-0 md:border-r border-zinc-200 flex flex-col p-4 md:p-8 flex-shrink-0 h-auto md:h-full md:overflow-y-auto">
          <div className="mb-6 md:mb-10">
            <h2 className="text-lg md:text-xl font-bold text-[#1A3C34] mb-1">Widget Variations</h2>
          </div>

          <div className="space-y-8 md:space-y-10">
            {/* Grouped Variations */}
            {(['Meal Trigger', 'Smart Bundle', 'Replenishment', 'Discovery'] as WidgetType[]).map((type) => (
              <div key={type}>
                <div className="flex items-center gap-2 mb-4">
                  {type === 'Replenishment' && <RefreshCw size={16} className="text-zinc-800" />}
                  {type === 'Meal Trigger' && <Utensils size={16} className="text-zinc-800" />}
                  {type === 'Smart Bundle' && <Package size={16} className="text-zinc-800" />}
                  {type === 'Discovery' && <Sparkles size={16} className="text-zinc-800" />}
                  <span className="text-xs font-bold tracking-wider text-zinc-800 uppercase">{type}S</span>
                </div>
                <div className="space-y-2">
                  {VARIATIONS.filter(v => v.type === type).map((v) => (
                    <button
                      key={v.id}
                      onClick={() => {
                        const index = VARIATIONS.findIndex(variation => variation.id === v.id);
                        setCurrentIndex(index);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all relative overflow-hidden ${
                        currentIndex === VARIATIONS.findIndex(variation => variation.id === v.id)
                          ? 'bg-zinc-50 text-[#1A3C34]' 
                          : 'text-zinc-500 hover:bg-zinc-50'
                      }`}
                    >
                      {currentIndex === VARIATIONS.findIndex(variation => variation.id === v.id) && (
                        <svg className="absolute inset-0 w-full h-full pointer-events-none">
                          <rect
                            x="0" y="0" width="100%" height="100%"
                            rx="12" ry="12"
                            fill="none"
                            stroke="#1A3C34"
                            strokeWidth="4"
                            pathLength="100"
                            strokeDasharray="100"
                            strokeDashoffset={100 - (progress * 100)}
                            className="transition-all duration-75 ease-linear"
                          />
                        </svg>
                      )}
                      <div className="flex flex-col items-start min-w-0 z-10">
                        <span className="text-sm font-semibold truncate w-full text-left">{v.title}</span>
                        {currentIndex === VARIATIONS.findIndex(variation => variation.id === v.id) && (
                          <span className="text-[9px] text-zinc-500 font-medium mt-0.5">Context + Light emotion</span>
                        )}
                      </div>
                      <div className="z-10">
                        {v.type === 'Replenishment' && <Plus size={18} className={currentIndex === VARIATIONS.findIndex(variation => variation.id === v.id) ? 'text-[#1A3C34]' : 'text-zinc-300'} />}
                        {v.type === 'Meal Trigger' && <ArrowRight size={18} className={currentIndex === VARIATIONS.findIndex(variation => variation.id === v.id) ? 'text-[#1A3C34]' : 'text-zinc-300'} />}
                        {v.type === 'Smart Bundle' && <Package size={18} className={currentIndex === VARIATIONS.findIndex(variation => variation.id === v.id) ? 'text-[#1A3C34]' : 'text-zinc-300'} />}
                        {v.type === 'Discovery' && <Eye size={18} className={currentIndex === VARIATIONS.findIndex(variation => variation.id === v.id) ? 'text-[#1A3C34]' : 'text-zinc-300'} />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-10">
            <button className="w-full bg-[#1A3C34] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#132c26] transition-all shadow-lg shadow-[#1A3C34]/10">
              <Plus size={20} />
              Create New Variation
            </button>
          </div>
        </aside>

        {/* Preview Area */}
        <section className="flex-1 p-4 md:p-12 flex flex-col lg:flex-row items-center justify-start lg:justify-center gap-8 lg:gap-16 overflow-visible md:overflow-y-auto lg:overflow-hidden bg-[#faf2e6] py-8 lg:py-12">
          {/* Mobile Home Preview */}
          <PhoneFrame>
            <div className="h-full w-full bg-[#F9F9F7] p-4 sm:p-5 flex flex-col overflow-y-auto no-scrollbar relative">
              {/* Status Bar Mock */}
              <div className="flex justify-between items-center mb-4 sm:mb-5 px-2 flex-shrink-0">
                <span className="text-xs font-bold text-zinc-900">1:17</span>
                <div className="flex gap-1.5">
                  <div className="w-4 h-2.5 bg-zinc-900/20 rounded-sm" />
                  <div className="w-4 h-2.5 bg-zinc-900/20 rounded-sm" />
                  <div className="w-6 h-2.5 border border-zinc-900/20 rounded-sm" />
                </div>
              </div>

              {/* Top Calendar Widget */}
              <div className="bg-white/80 backdrop-blur-md rounded-[28px] p-4 flex items-center gap-4 mb-4 shadow-sm border border-white/40 flex-shrink-0">
                <div className="flex flex-col items-center">
                  <span className="text-[8px] font-bold text-red-500 uppercase tracking-widest mb-0.5">SAT</span>
                  <span className="text-xl font-bold leading-none">21</span>
                </div>
                <div className="w-px h-6 bg-zinc-200" />
                <div>
                  <h4 className="text-[11px] font-bold text-zinc-900">Weekly Run</h4>
                  <p className="text-[8px] text-zinc-400 font-medium">In 2 hours</p>
                </div>
              </div>

              {/* Dynamic Widget */}
              <div className="mb-4 flex-shrink-0">
                <HomeWidget variation={activeVariation} />
              </div>

              {/* Icons and Square Widget Row */}
              <div className="flex gap-3 sm:gap-4 mb-3 sm:mb-4 flex-shrink-0">
                {/* App Icons Grid (2x2) */}
                <div className="grid grid-cols-2 gap-2 flex-1">
                  <AppIcon icon={Mail} label="Gmail" />
                  <AppIcon icon={ImageIcon} label="Photos" />
                </div>

                {/* New Square Widget */}
                <div className="w-[100px] h-[100px] sm:w-[110px] sm:h-[110px] bg-white/80 backdrop-blur-md rounded-[24px] sm:rounded-[28px] p-2.5 sm:p-3 flex flex-col shadow-sm border border-white/40 overflow-hidden flex-shrink-0">
                  <h3 className="text-[10px] font-bold text-zinc-900 leading-tight line-clamp-2">{activeVariation.title}</h3>
                  <div className="flex-1 flex items-center justify-center">
                    <img 
                      src={activeVariation.image} 
                      alt={activeVariation.title} 
                      className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-full"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = LOGO_URL;
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* New Line Widget (Showcasing variations) */}
              <div className="flex flex-col gap-1 mb-4 overflow-hidden">
                <LineWidget variation={activeVariation} />
              </div>

              {/* Dock */}
              <div className="mt-auto bg-white/30 backdrop-blur-xl rounded-[28px] sm:rounded-[32px] p-2 sm:p-2.5 flex justify-between items-center gap-2 sm:gap-2.5 border border-white/20 flex-shrink-0 sticky bottom-0 z-10">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-2xl shadow-sm overflow-hidden flex items-center justify-center">
                  <Camera size={20} className="text-zinc-600 sm:w-6 sm:h-6" />
                </div>
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-2xl shadow-sm overflow-hidden flex items-center justify-center">
                  <Phone size={20} className="text-zinc-600 sm:w-6 sm:h-6" />
                </div>
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-2xl shadow-sm overflow-hidden flex items-center justify-center">
                  <MessageSquare size={20} className="text-zinc-600 sm:w-6 sm:h-6" />
                </div>
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-2xl shadow-sm overflow-hidden flex items-center justify-center">
                  <Play size={20} className="text-zinc-600 sm:w-6 sm:h-6" />
                </div>
              </div>
              
              {/* Home Indicator */}
              <div className="w-24 h-1 bg-black/20 rounded-full mx-auto mt-3 flex-shrink-0" />
            </div>
          </PhoneFrame>

          {/* Mobile Cart Impact */}
          <PhoneFrame>
            <div className="h-full w-full bg-[#FAF9F4] flex flex-col">
              {/* Header */}
              <div className="px-4 py-4 flex items-center gap-4 flex-shrink-0 border-b border-zinc-200/60">
                <button className="p-1 -ml-1"><ArrowLeft size={24} strokeWidth={1.5} className="text-zinc-800" /></button>
                <h2 className="text-[24px] font-normal text-zinc-900 tracking-tight font-serif">Your Cart</h2>
              </div>

              <div className="flex-1 overflow-y-auto px-4 no-scrollbar">
                {/* Review items */}
                <div className="bg-white rounded-[16px] border border-zinc-200 shadow-sm mb-4 mt-4 overflow-hidden">
                  <div className="px-4 py-3.5 border-b border-zinc-100 flex items-center justify-between">
                    <h3 className="text-[16px] font-bold text-zinc-900">Review items</h3>
                    <span className="text-[14px] font-medium text-zinc-500">{activeVariation.cartItems.length} items</span>
                  </div>
                  <div className="px-4 divide-y divide-zinc-100">
                    {/* Dynamic Items */}
                    <AnimatePresence mode="popLayout">
                      {activeVariation.cartItems.map((item, idx) => (
                        <CartItemRow key={`${activeVariation.id}-${idx}`} item={item} isJustAdded />
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Missed something */}
                <div className="bg-white border border-zinc-200 rounded-[16px] py-4 flex items-center justify-center gap-1.5 mb-4 shadow-sm">
                  <span className="text-[15px] font-bold text-zinc-900">Missed something?</span>
                  <button className="text-[15px] font-bold text-[#059669]">Add more items</button>
                </div>

                {/* Snacks and Munchies */}
                <div className="bg-white rounded-[16px] border border-zinc-200 shadow-sm mb-8 overflow-hidden">
                  <div className="px-4 py-4">
                    <h3 className="text-[16px] font-bold text-zinc-900 mb-4">Snacks and Munchies</h3>
                    <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar">
                      <ProductCardSmall name="Healthy Master Mix veg chips" price={109} originalPrice={136} image="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍟</text></svg>" weight="30g" />
                      <ProductCardSmall name="Pack of 3 Lil Miss Cookies" price={150} originalPrice={180} image="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🍪</text></svg>" weight="3x40g" />
                      <ProductCardSmall name="Pepsi Orange" price={40} originalPrice={50} image="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f4f3ed'/><text x='50' y='50' font-size='50' text-anchor='middle' dominant-baseline='central'>🥤</text></svg>" weight="250 ml" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-[#F4FBFA] border-t border-zinc-200 px-3 sm:px-4 py-2.5 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-[11px] sm:text-[14px] font-bold text-zinc-900 whitespace-nowrap">FirstClub Wallet:</span>
                  <span className="text-[11px] sm:text-[14px] font-bold text-[#059669]">₹0</span>
                </div>
                <button className="text-[10px] sm:text-[13px] font-medium text-[#059669] underline underline-offset-2 whitespace-nowrap">Add Balance</button>
              </div>
              <div className="bg-[#FAF9F4] px-3 sm:px-4 py-3 sm:py-4 pb-5 sm:pb-6 flex items-center justify-between gap-3 sm:gap-4 flex-shrink-0">
                <div className="flex flex-col min-w-0">
                  <span className="text-[20px] sm:text-[28px] font-bold text-zinc-900 leading-none truncate">₹{subtotal}</span>
                  <button className="text-[10px] sm:text-[14px] font-medium text-[#059669] text-left mt-1 whitespace-nowrap">View Bill</button>
                </div>
                <button className="bg-[#0A2E26] text-white px-4 sm:px-8 py-2.5 sm:py-3.5 rounded-full font-medium text-[12px] sm:text-[16px] hover:bg-[#08241e] transition-all whitespace-nowrap">
                  Add Address
                </button>
              </div>
              
              {/* Home Indicator */}
              <div className="w-32 h-1 bg-black/20 rounded-full mx-auto mb-2 flex-shrink-0" />
            </div>
          </PhoneFrame>
        </section>
      </main>
      <div className="fixed bottom-4 right-4 z-[60] pointer-events-auto">
        <a href="https://jayrajmakhar.com/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-600 font-medium text-[10px] sm:text-xs tracking-wide transition-colors">
          a verse by https://jayrajmakhar.com/
        </a>
      </div>
    </div>
  );
}
