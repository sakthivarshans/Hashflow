interface LanguageDisplayProps {
    language: string;
}

export default function LanguageDisplay({ language }: LanguageDisplayProps) {
    return (
        <div 
            style={{
                color: '#00eaff',
                fontSize: '16px',
                fontWeight: 600,
                marginBottom: '8px'
            }}
            dangerouslySetInnerHTML={{ __html: `<div>${language}</div>` }}
        />
    );
}
