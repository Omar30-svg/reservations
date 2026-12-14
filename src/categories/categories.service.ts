import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { Category } from './entities/category.entity.js';

@Injectable()
export class CategoriesService {
  private categories: Category  [] = [];
private nextId: number = 1;
  create(createCategoryDto: CreateCategoryDto) {
    const newCategory: Category = {
      id: this.nextId++,
      name: createCategoryDto.name,
      description: createCategoryDto.description,
    };
    this.categories.push(newCategory);
    return newCategory;
  }

  findAll() {
  return this.categories; 
  }

  findOne(id: number) {
    const category = this.categories.find(category => category.id === id);
    if (!category) {
      throw new Error(`Category with id ${id} not found`);
    }
    return category;
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const category = this.findOne(id);
    Object.assign(category, updateCategoryDto);
    return category;  
  }

  remove(id: number) {
    const category = this.findOne(id);
    this.categories = this.categories.filter(c => c.id !== id);
    return category;  
  }
}
