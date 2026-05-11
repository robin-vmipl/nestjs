import { Injectable, NotFoundException } from '@nestjs/common';
import type { Cat } from './interfaces/cat.interface';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';

@Injectable()
export class CatsService {
  private cats: Cat[] = [];
  private idCounter = 1;

  create(createCatDto: CreateCatDto): Cat {
    const newCat: Cat = {
      id: this.idCounter++,
      ...createCatDto,
    };

    this.cats.push(newCat);
    return newCat;
  }

  findAll(): Cat[] {
    return this.cats;
  }

  findOne(id: number): Cat {
    const cat = this.cats.find((c) => c.id === id);

    if (!cat) {
      throw new NotFoundException(`Cat with ID ${id} not found`);
    }

    return cat;
  }

  update(id: number, updateCatDto: UpdateCatDto): Cat {
    const cat = this.findOne(id);

    const updatedCat: Cat = {
      ...cat,
      ...updateCatDto,
    };

    const index = this.cats.findIndex((c) => c.id === id);
    this.cats[index] = updatedCat;

    return updatedCat;
  }

  remove(id: number): { message: string } {
    const index = this.cats.findIndex((c) => c.id === id);

    if (index === -1) {
      throw new NotFoundException(`Cat with ID ${id} not found`);
    }

    this.cats.splice(index, 1);

    return { message: `Cat with ID ${id} deleted successfully` };
  }
}