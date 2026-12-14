import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.entity';
import { CreateCommunityDto } from './dto/create-community.dto';
import { UpdateCommunityDto } from './dto/update-community.dto';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  create(dto: CreateCommunityDto): Community {
    this.assertNameAvailable(dto.name);
    const now = new Date();
    const community: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      createdAt: now,
      updatedAt: now,
    };
    this.communities.push(community);
    return community;
  }

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }
    const term = search.toLowerCase();
    return this.communities.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        (c.description ?? '').toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community ${id} not found`);
    }
    return community;
  }

  update(id: string, dto: UpdateCommunityDto): Community {
    const community = this.findOne(id);
    if (dto.name && dto.name !== community.name) {
      this.assertNameAvailable(dto.name);
    }
    Object.assign(community, dto, { updatedAt: new Date() });
    return community;
  }

  remove(id: string): void {
    const community = this.findOne(id);
    this.communities = this.communities.filter((c) => c.id !== community.id);
  }

  private assertNameAvailable(name: string): void {
    const taken = this.communities.some(
      (c) => c.name.toLowerCase() === name.toLowerCase(),
    );
    if (taken) {
      throw new ConflictException(`Community "${name}" already exists`);
    }
  }
}