import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { MEETING_ROOMS, MeetingRoom } from './bookings.data.js';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

const MAX_LIMIT = 50;

function isValidDateString(value: unknown): boolean {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (room !== undefined && !MEETING_ROOMS.includes(room as MeetingRoom)) {
      throw new BadRequestException(`room ต้องเป็นหนึ่งใน: ${MEETING_ROOMS.join(', ')}`);
    }
    if (date !== undefined && !isValidDateString(date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ที่ถูกต้อง');
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.bookingsService.findAll(
      room as MeetingRoom | undefined,
      date,
      pageNumber,
      limitNumber,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    this.validatePayload(dto, true);
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookingDto) {
    this.validatePayload(dto, false);
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }

  private validatePayload(dto: Partial<CreateBookingDto>, isCreate: boolean) {
    if (!dto || typeof dto !== 'object') {
      throw new BadRequestException('รูปแบบข้อมูล Body ไม่ถูกต้อง');
    }

    if (isCreate || dto.room !== undefined) {
      if (!MEETING_ROOMS.includes(dto.room as MeetingRoom)) {
        throw new BadRequestException(`room ต้องเป็นหนึ่งใน: ${MEETING_ROOMS.join(', ')}`);
      }
    }

    if (isCreate || dto.bookedBy !== undefined) {
      if (
        typeof dto.bookedBy !== 'string' ||
        dto.bookedBy.trim().length < 1 ||
        dto.bookedBy.trim().length > 80
      ) {
        throw new BadRequestException('bookedBy ต้องเป็นข้อความยาว 1 ถึง 80 อักขระ');
      }
    }

    if (isCreate || dto.date !== undefined) {
      if (!isValidDateString(dto.date)) {
        throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ที่ถูกต้อง');
      }
    }

    if (isCreate || dto.startHour !== undefined) {
      if (!Number.isInteger(dto.startHour) || dto.startHour! < 8 || dto.startHour! > 18) {
        throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
      }
    }

    if (isCreate || dto.hours !== undefined) {
      if (!Number.isInteger(dto.hours) || dto.hours! < 1 || dto.hours! > 4) {
        throw new BadRequestException('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4');
      }
    }
  }
}