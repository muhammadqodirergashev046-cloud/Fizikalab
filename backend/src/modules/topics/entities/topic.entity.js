import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Topic {
  @Prop({ type: String, required: true, trim: true })
  title;

  @Prop({ type: String, required: true, unique: true, lowercase: true, trim: true })
  slug;

  @Prop({ type: Number, required: true, min: 5, max: 11, index: true })
  grade;

  @Prop({ type: String, required: true, trim: true, index: true })
  chapter;

  @Prop({ type: String, default: '' })
  shortDescription;

  // Nazariya (markdown)
  @Prop({ type: String, default: '' })
  content;

  @Prop({
    type: [
      {
        _id: false,
        latex: { type: String, required: true },
        description: { type: String, default: '' },
        // Belgilar izohi (hover tooltip uchun)
        symbols: [{ _id: false, symbol: String, meaning: String }],
      },
    ],
    default: [],
  })
  formulas;

  // Frontend'dagi simulyatsiya komponenti identifikatori, masalan "archimedes"
  @Prop({ type: String, default: '' })
  simulationKey;

  @Prop({ type: String, default: '' })
  icon;

  @Prop({ type: String, default: '' })
  coverImage;

  @Prop({ type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' })
  difficulty;

  @Prop({ type: Number, default: 0 })
  order;

  @Prop({ type: Boolean, default: true, index: true })
  isPublished;
}

export const TopicSchema = SchemaFactory.createForClass(Topic);
TopicSchema.index({ grade: 1, order: 1 });
