/**
 * 미디어(이미지) 업로드 추상화 인터페이스
 *
 * 현재는 로컬 브라우저 미리보기(Data URL)를 반환하는 LocalMediaService를 사용합니다.
 * 추후 Cloudinary 연동 시 VITE_CLOUDINARY_CLOUD_NAME, VITE_CLOUDINARY_UPLOAD_PRESET
 * 환경 변수만 설정하면 CloudinaryMediaService로 자동 전환됩니다.
 */
export interface MediaUploadResult {
  url: string;
  publicId?: string;
  provider: 'LOCAL_DATA_URL' | 'CLOUDINARY';
  fileName: string;
}

export interface MediaUploadService {
  readonly providerName: 'LOCAL_DATA_URL' | 'CLOUDINARY';
  uploadImage(file: File, folder?: string): Promise<MediaUploadResult>;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

function validateImageFile(file: File): void {
  if (!file.type.startsWith('image/')) {
    throw new Error('이미지 파일(PNG, JPG, WebP, SVG 등)만 업로드할 수 있습니다.');
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('이미지 파일 크기는 5MB 이하만 업로드할 수 있습니다.');
  }
}

class LocalMediaService implements MediaUploadService {
  readonly providerName = 'LOCAL_DATA_URL' as const;

  async uploadImage(file: File): Promise<MediaUploadResult> {
    validateImageFile(file);

    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('이미지 파일을 읽는 중 오류가 발생했습니다.'));
        }
      };
      reader.onerror = () => reject(new Error('이미지 파일을 읽는 중 오류가 발생했습니다.'));
      reader.readAsDataURL(file);
    });

    return {
      url: dataUrl,
      provider: 'LOCAL_DATA_URL',
      fileName: file.name,
    };
  }
}

/**
 * Cloudinary Unsigned Upload 어댑터
 *
 * 연동 가이드:
 * `.env` 파일에 아래 값을 추가하면 자동으로 활성화됩니다.
 * - VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
 * - VITE_CLOUDINARY_UPLOAD_PRESET=your_unsigned_preset
 */
class CloudinaryMediaService implements MediaUploadService {
  readonly providerName = 'CLOUDINARY' as const;
  private readonly cloudName: string;
  private readonly uploadPreset: string;

  constructor(cloudName: string, uploadPreset: string) {
    this.cloudName = cloudName;
    this.uploadPreset = uploadPreset;
  }

  async uploadImage(file: File, folder = 'portfolio'): Promise<MediaUploadResult> {
    validateImageFile(file);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', this.uploadPreset);
    formData.append('folder', folder);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      },
    );

    if (!response.ok) {
      let detail = '';
      try {
        const errJson = (await response.json()) as { error?: { message?: string } };
        if (errJson.error?.message) {
          detail = ` (${errJson.error.message})`;
        }
      } catch {
        // ignore JSON parse errors
      }
      throw new Error(`Cloudinary 이미지 업로드에 실패했습니다.${detail}`);
    }

    const data = (await response.json()) as {
      secure_url: string;
      public_id: string;
    };

    return {
      url: data.secure_url,
      publicId: data.public_id,
      provider: 'CLOUDINARY',
      fileName: file.name,
    };
  }
}

function createMediaService(): MediaUploadService {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;

  if (cloudName && uploadPreset) {
    return new CloudinaryMediaService(cloudName, uploadPreset);
  }
  return new LocalMediaService();
}

export const mediaService: MediaUploadService = createMediaService();
