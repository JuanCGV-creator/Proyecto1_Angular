import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';
import { SidebarComponent } from '../sidebar/sidebar';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './product-list.html',
  styles: [
    `
    .product-container {
      padding: 30px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .filters {
      display: flex;
      gap: 20px;
      margin-bottom: 30px;
    }
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }
    .product-card {
      padding: 24px;
      transition: all 0.3s;
    }
    .product-card:hover {
      transform: translateY(-5px);
      border-color: var(--primary);
    }
    .product-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary);
      margin: 15px 0;
    }
    .stock-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .stock-low { background: rgba(239, 68, 68, 0.1); color: var(--error); }
    .stock-ok { background: rgba(16, 185, 129, 0.1); color: var(--success); }
    `
  ]
})
export class ProductListComponent implements OnInit {
  products: any[] = [];
  categories: string[] = [];
  search: string = '';
  selectedCategory: string = 'todas';

  // Modal logic
  isModalOpen = false;
  editingProduct: any = null;
  currentProduct: any = this.getEmptyProduct();

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  getEmptyProduct() {
    return {
      nombre_producto: '',
      descripcion: '',
      codigo_producto: '',
      categoria: '',
      precio: 0,
      stock: 0,
      stock_minimo: 5,
      unidad_medida: 'Unidad',
      estado: 'ACTIVO'
    };
  }

  loadProducts() {
    const params = {
      search: this.search,
      categoria: this.selectedCategory
    };
    this.productService.getProducts(params).subscribe({
      next: (data) => {
        this.products = data.productos;
        this.categories = data.categorias;
      },
      error: (err) => console.error('Error loading products:', err)
    });
  }

  onFilter() {
    this.loadProducts();
  }

  openCreateModal() {
    this.editingProduct = null;
    this.currentProduct = this.getEmptyProduct();
    this.isModalOpen = true;
  }

  openEditModal(product: any) {
    this.editingProduct = product;
    this.currentProduct = { ...product };
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  onSave() {
    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct.id_producto, this.currentProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.closeModal();
        },
        error: (err) => alert(err.error?.error || 'Error al actualizar')
      });
    } else {
      this.productService.createProduct(this.currentProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.closeModal();
        },
        error: (err) => alert(err.error?.error || 'Error al crear')
      });
    }
  }

  onAnnul(id: number) {
    if (confirm('¿Está seguro de anular este producto?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => this.loadProducts(),
        error: (err) => alert(err.error?.error || 'Error al anular')
      });
    }
  }
}
