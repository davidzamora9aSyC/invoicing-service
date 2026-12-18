import { Transform, Type } from 'class-transformer';
import { IsArray, IsBoolean, IsEmail, IsIn, IsInt, IsOptional, IsString, MaxLength, Min, MinLength, ValidateNested } from 'class-validator';

const blankToUndefined = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  return trimmed || undefined;
};

const asCalendarDate = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, 10);
};

export class FacilFacturaIssuerProfileDto {
  @IsOptional() @IsIn(['NATURAL', 'JURIDICA']) personType?: 'NATURAL' | 'JURIDICA';
  @IsOptional() @IsString() @MaxLength(180) tradeName?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(2) digitCheck?: string;
  @IsOptional() @Transform(blankToUndefined) @IsIn(['RESPONSABLE_IVA', 'NO_RESPONSABLE_IVA', 'SIMPLE']) taxRegime?: string;
  @IsOptional() @IsString() @MaxLength(8) ciiu?: string;
  @IsOptional() @IsString() @MaxLength(40) mercantileRegistration?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(180) website?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(180) customerCareEmail?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(180) dataProtectionEmail?: string;
  @IsOptional() @Transform(blankToUndefined) @IsIn(['ORDINARIO', 'SIMPLE', 'ESPECIAL']) incomeRegime?: string;
  @IsOptional() @IsArray() @IsIn(['13', '09', '15'], { each: true }) fiscalResponsibilityCodes?: string[];
  @IsOptional() @IsBoolean() demoClient?: boolean;
  @IsOptional() @IsBoolean() foreignCurrency?: boolean;
  @IsOptional() @IsIn(['NONE', 'ROUND_DOWN']) centAdjustment?: string;
  @IsOptional() @IsIn(['SHORT', 'FULL']) lineWithholdingLabel?: string;
  @IsOptional() @IsIn(['SHORT', 'FULL']) footerWithholdingLabel?: string;
  @IsOptional() @IsIn(['DOT_DECIMAL', 'COMMA_DECIMAL']) numberFormat?: string;
  @IsOptional() @IsString() @MaxLength(120) commercialOwner?: string;
  @IsOptional() @Transform(blankToUndefined) @IsEmail({ require_tld: false }) notificationEmail?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(300) address?: string;
  @IsOptional() @IsString() @MaxLength(120) cityName?: string;
  @IsOptional() @IsString() @MaxLength(8) cityCode?: string;
  @IsOptional() @IsString() @MaxLength(120) departmentName?: string;
  @IsOptional() @IsString() @MaxLength(80) repFirstName?: string;
  @IsOptional() @IsString() @MaxLength(80) repOtherNames?: string;
  @IsOptional() @IsString() @MaxLength(80) repFirstLastName?: string;
  @IsOptional() @IsString() @MaxLength(80) repSecondLastName?: string;
  @IsOptional() @Transform(blankToUndefined) @IsIn(['CC', 'CE', 'PASSPORT', 'NIT']) repDocType?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(40) repDocNumber?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(80) repDocCountry?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(180) repEmail?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(40) repCode98?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(80) repDepartment?: string;
  @IsOptional() @Transform(blankToUndefined) @IsString() @MaxLength(80) repOrgType?: string;
  @IsOptional() @Transform(asCalendarDate) @IsString() @MaxLength(10) repStartDate?: string;
}

export class RequestFacilFacturaActivationDto {
  @IsIn(['INVOICE', 'RIPS', 'BOTH'])
  scope!: 'INVOICE' | 'RIPS' | 'BOTH';

  @IsString()
  @MinLength(2)
  legalName!: string;

  @Transform(blankToUndefined)
  @IsEmail({ require_tld: false })
  email!: string;

  @IsIn(['NIT', 'CC', 'CE', 'PASSPORT'])
  identificationType!: 'NIT' | 'CC' | 'CE' | 'PASSPORT';

  @IsString()
  @MinLength(3)
  identification!: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsIn(['RUT', 'MANUAL'])
  identitySource?: 'RUT' | 'MANUAL';

  @IsOptional()
  @IsIn(['UPLOADED', 'WRITTEN', 'PENDING'])
  dianCertificateStatus?: 'UPLOADED' | 'WRITTEN' | 'PENDING';

  @IsOptional()
  @IsString()
  @MinLength(8)
  rutImageId?: string;

  @IsOptional()
  @IsString()
  rutFileName?: string;

  @IsOptional()
  @IsString()
  resolutionPdfImageId?: string;

  @IsOptional()
  @IsString()
  resolutionPdfFileName?: string;

  @IsOptional()
  @IsString()
  resolutionPrefix?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  resolutionNumber?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  resolutionRangeInitial?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  resolutionRangeFinal?: number;

  @IsOptional()
  @IsString()
  resolutionValidFrom?: string;

  @IsOptional()
  @IsString()
  resolutionValidUntil?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => FacilFacturaIssuerProfileDto)
  issuerProfile?: FacilFacturaIssuerProfileDto;
}
