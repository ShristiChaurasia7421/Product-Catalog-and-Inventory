import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity('categories')
export class Category {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({length:100, unique:true})
    name: string;

    @CreateDateColumn({name: 'created_at'})
    createdAt: Date;
}