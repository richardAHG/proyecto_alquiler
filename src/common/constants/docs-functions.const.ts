import { ApiBodyOptions, ApiResponseOptions } from '@nestjs/swagger';
import { HttpStatus } from '@nestjs/common';
import {
  IConfigurationApiResponseDefault,
  IExamplesApiResponseDefault,
} from '../interfaces/endpoint-docs.interface';

export const ApiBodyDefault = (
  type: any,
  description: string,
  examples: IExamplesApiResponseDefault[] = [],
): ApiBodyOptions => {
  return {
    type,
    description,
    ...(examples.length > 0 && {
      examples: examples.reduce(
        (acc, { summary, value }, index) => ({
          ...acc,
          [`example-${index}`]: {
            summary: `${examples.length > 1 ? `${index + 1} - ` : ''}${
              summary || description
            }`,
            value,
          },
        }),
        {},
      ),
    }),
  };
};

export const ApiResponseDefault = (
  status: HttpStatus,
  description: string,
  examples: { summary?: string; value: any }[] = [],
  contentType?: string,
): ApiResponseOptions => ({
  status,
  description,
  ...(examples.length > 0 && {
    content: {
      [contentType ?? 'application/json']: {
        examples: examples.reduce(
          (acc, { summary, value }, index) => ({
            ...acc,
            [`example-${index}`]: {
              summary: `${examples.length > 1 ? `${index + 1} - ` : ''}${
                summary || description
              }`,
              value,
            },
          }),
          {},
        ),
      },
    },
  }),
});
