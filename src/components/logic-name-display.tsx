interface LogicNameDisplayProps {
    logicName: string;
}

export default function LogicNameDisplay({ logicName }: LogicNameDisplayProps) {
    return (
        <div 
            style={{
                color: '#00eaff',
                fontSize: '20px',
                fontWeight: 700,
                textTransform: 'uppercase',
                marginBottom: '10px'
            }}
            dangerouslySetInnerHTML={{ __html: `<div>${logicName}</div>` }}
        />
    );
}
